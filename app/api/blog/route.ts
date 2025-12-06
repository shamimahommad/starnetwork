import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongo";
import BlogPost from "@/models/BlogPost";
import { checkAdminAuth } from "@/lib/auth-simple";

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    // Check if admin - if so, return all posts, otherwise only published
    const auth = request.cookies.get("admin-auth")?.value;
    const filter = auth === "logged-in" ? {} : { published: true };
    
    const posts = await BlogPost.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .select("-content"); // Exclude full content for list view
    return NextResponse.json(posts);
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch blog posts" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const authError = checkAdminAuth(request);
    if (authError) return authError;

    await connectDB();
    const body = await request.json();
    
    // Set publishedAt if published
    if (body.published && !body.publishedAt) {
      body.publishedAt = new Date();
    }

    const post = new BlogPost(body);
    await post.save();

    return NextResponse.json(post, { status: 201 });
  } catch (error: any) {
    console.error("Error creating blog post:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create blog post" },
      { status: 500 }
    );
  }
}
