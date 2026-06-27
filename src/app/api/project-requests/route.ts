import { NextRequest } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { z } from "zod";
import { getDb } from "@/lib/mongodb";
import { jsonError, jsonOk, parseObjectId } from "@/lib/api-utils";
import type { ProjectRequest, UploadedFile } from "@/lib/types";

const projectSchema = z.object({
  name: z.string().min(1),
  company: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  jobTitle: z.string().optional(),
  projectType: z.string().optional(),
  industry: z.string().optional(),
  employees: z.string().optional(),
  challenge: z.string().min(1),
  requirements: z.string().optional(),
  timeline: z.string().optional(),
  budget: z.string().optional(),
  notes: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type") ?? "";

  if (contentType.includes("multipart/form-data")) {
    return handleMultipartSubmit(request);
  }

  const body = await request.json();
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) return jsonError("Invalid data");

  return createProjectRequest(parsed.data, []);
}

async function handleMultipartSubmit(request: NextRequest) {
  const formData = await request.formData();
  const data = {
    name: String(formData.get("name") ?? ""),
    company: String(formData.get("company") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? "") || undefined,
    jobTitle: String(formData.get("jobTitle") ?? "") || undefined,
    projectType: String(formData.get("projectType") ?? "") || undefined,
    industry: String(formData.get("industry") ?? "") || undefined,
    employees: String(formData.get("employees") ?? "") || undefined,
    challenge: String(formData.get("challenge") ?? ""),
    requirements: String(formData.get("requirements") ?? "") || undefined,
    timeline: String(formData.get("timeline") ?? "") || undefined,
    budget: String(formData.get("budget") ?? "") || undefined,
    notes: String(formData.get("notes") ?? "") || undefined,
  };

  const parsed = projectSchema.safeParse(data);
  if (!parsed.success) return jsonError("Invalid form data");

  const fileIds: string[] = [];
  const files = formData.getAll("files").filter((f) => f instanceof File) as File[];

  if (files.length > 0) {
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadDir, { recursive: true });
    const db = await getDb();

    for (const file of files) {
      if (file.size === 0) continue;
      if (file.size > 5 * 1024 * 1024) {
        return jsonError(`File "${file.name}" exceeds the 5MB limit.`);
      }

      const buffer = Buffer.from(await file.arrayBuffer());
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
      const filePath = path.join(uploadDir, safeName);
      await writeFile(filePath, buffer);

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
  }

  return createProjectRequest(parsed.data, fileIds);
}

async function createProjectRequest(
  data: z.infer<typeof projectSchema>,
  fileIds: string[]
) {
  const now = new Date();
  const db = await getDb();
  const result = await db.collection<ProjectRequest>("projectRequests").insertOne({
    ...data,
    fileIds,
    status: "new",
    createdAt: now,
    updatedAt: now,
  });

  if (fileIds.length > 0) {
    await db.collection("uploads").updateMany(
      { _id: { $in: fileIds.map((id) => parseObjectId(id)!).filter(Boolean) } },
      { $set: { projectRequestId: result.insertedId.toString() } }
    );
  }

  return jsonOk({ success: true, id: result.insertedId.toString() }, 201);
}
