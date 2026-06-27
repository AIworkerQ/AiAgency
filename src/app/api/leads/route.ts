import { NextRequest } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { ObjectId } from "mongodb";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { jsonError, jsonOk } from "@/lib/api-utils";
import type { Lead, ProjectRequest, UploadedFile } from "@/lib/types";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const leadSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  company: z.string().min(1),
  phone: z.string().optional(),
  jobTitle: z.string().optional(),
  projectType: z.string().min(1),
  industry: z.string().optional(),
  requirements: z.string().optional(),
  challenge: z.string().min(1),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  notes: z.string().optional(),
});

async function saveUploadedFiles(files: File[]): Promise<string[]> {
  if (files.length === 0) return [];

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });
  const db = await getDb();
  const fileIds: string[] = [];

  for (const file of files) {
    if (file.size === 0) continue;
    if (file.size > MAX_FILE_SIZE) {
      throw new Error(`File "${file.name}" exceeds 5MB limit`);
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    await writeFile(path.join(uploadDir, safeName), buffer);

    const upload: UploadedFile = {
      filename: safeName,
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      path: `/uploads/${safeName}`,
      uploadedAt: new Date(),
    };

    const result = await db.collection<UploadedFile>("uploads").insertOne(upload);
    fileIds.push(result.insertedId.toString());
  }

  return fileIds;
}

async function createLeadAndProjectRequest(
  data: z.infer<typeof leadSchema>,
  fileIds: string[]
) {
  const now = new Date();
  const db = await getDb();

  const leadResult = await db.collection<Lead>("leads").insertOne({
    ...data,
    fileIds,
    source: "website",
    status: "new",
    createdAt: now,
    updatedAt: now,
  });

  const leadId = leadResult.insertedId.toString();

  const projectResult = await db.collection<ProjectRequest>("projectRequests").insertOne({
    name: data.name,
    company: data.company,
    email: data.email,
    phone: data.phone,
    jobTitle: data.jobTitle,
    projectType: data.projectType,
    industry: data.industry,
    challenge: data.challenge,
    requirements: data.requirements,
    timeline: data.timeline,
    budget: data.budget,
    notes: data.notes,
    fileIds,
    status: "new",
    createdAt: now,
    updatedAt: now,
  });

  const projectRequestId = projectResult.insertedId.toString();

  if (fileIds.length > 0) {
    await db.collection("uploads").updateMany(
      { _id: { $in: fileIds.map((id) => new ObjectId(id)) } },
      { $set: { leadId, projectRequestId } }
    );
  }

  return { leadId, projectRequestId };
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") ?? "";

    if (!contentType.includes("multipart/form-data")) {
      const body = await request.json();
      const parsed = leadSchema.safeParse(body);
      if (!parsed.success) return jsonError("Invalid data");

      const { leadId } = await createLeadAndProjectRequest(parsed.data, []);
      return jsonOk({ success: true, leadId }, 201);
    }

    const formData = await request.formData();
    const data = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      company: String(formData.get("company") ?? ""),
      phone: String(formData.get("phone") ?? "") || undefined,
      jobTitle: String(formData.get("jobTitle") ?? "") || undefined,
      projectType: String(formData.get("projectType") ?? ""),
      industry: String(formData.get("industry") ?? "") || undefined,
      requirements: String(formData.get("requirements") ?? "") || undefined,
      challenge: String(formData.get("challenge") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      timeline: String(formData.get("timeline") ?? ""),
      notes: String(formData.get("notes") ?? "") || undefined,
    };

    const parsed = leadSchema.safeParse(data);
    if (!parsed.success) return jsonError("Invalid form data");

    const files = formData
      .getAll("files")
      .filter((f) => f instanceof File) as File[];
    const fileIds = await saveUploadedFiles(files);
    const { leadId } = await createLeadAndProjectRequest(parsed.data, fileIds);

    return jsonOk({ success: true, leadId }, 201);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to submit request";
    return jsonError(message, 400);
  }
}
