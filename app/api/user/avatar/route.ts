import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getDB } from "@/lib/mongodb";
import { uploadToCloudinary, deleteFromCloudinary } from "@/lib/cloudinary";
import { ObjectId } from "mongodb";

export const runtime = "nodejs";

function buildUserQuery(userId: string) {
  const query: Record<string, any> = { $or: [{ id: userId }] };
  if (ObjectId.isValid(userId)) {
    query.$or.push({ _id: new ObjectId(userId) });
  } else {
    query.$or.push({ _id: userId });
  }
  return query;
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 },
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No image file provided" },
        { status: 400 },
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Please upload a valid image file (PNG, JPG, WebP, etc.)" },
        { status: 400 },
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image file size exceeds the 5MB limit" },
        { status: 400 },
      );
    }

    const db = await getDB();
    const query = buildUserQuery(session.user.id);
    const existingUser = await db.collection("user").findOne(query);

    if (!existingUser) {
      return NextResponse.json(
        { error: "User account not found" },
        { status: 404 },
      );
    }

    if (existingUser.imagePublicId) {
      try {
        await deleteFromCloudinary(existingUser.imagePublicId);
      } catch (delErr) {
        console.warn("Failed to delete previous avatar from Cloudinary:", delErr);
      }
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { url, publicId } = await uploadToCloudinary(
      buffer,
      "gm-it-solution/avatars",
    );

    await db.collection("user").updateOne(query, {
      $set: {
        image: url,
        imagePublicId: publicId,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      image: url,
      imagePublicId: publicId,
      message: "Profile picture uploaded successfully!",
    });
  } catch (err: any) {
    console.error("POST /api/user/avatar error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to upload avatar" },
      { status: 500 },
    );
  }
}

export async function DELETE() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 },
      );
    }

    const db = await getDB();
    const query = buildUserQuery(session.user.id);
    const existingUser = await db.collection("user").findOne(query);

    if (!existingUser) {
      return NextResponse.json(
        { error: "User account not found" },
        { status: 404 },
      );
    }

    if (existingUser.imagePublicId) {
      await deleteFromCloudinary(existingUser.imagePublicId);
    }

    await db.collection("user").updateOne(query, {
      $set: {
        image: null,
        imagePublicId: null,
        updatedAt: new Date(),
      },
    });

    return NextResponse.json({
      success: true,
      message: "Profile picture removed successfully",
    });
  } catch (err: any) {
    console.error("DELETE /api/user/avatar error:", err);
    return NextResponse.json(
      { error: err?.message || "Failed to remove avatar" },
      { status: 500 },
    );
  }
}
