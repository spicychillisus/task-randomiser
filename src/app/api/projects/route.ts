import { NextResponse, NextRequest } from "next/server";
import prisma from "../prisma";

export async function GET() {
    const projects = await prisma.projects.findMany();
    return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
    const { name, description } = await req.json();

    if (!name || !description) {
        return NextResponse.json(
        { error: "Fields are empty"},
        { status: 400 }
      );
    }
}