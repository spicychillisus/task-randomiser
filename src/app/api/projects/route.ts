import { NextResponse, NextRequest } from "next/server";
import prisma from "../prisma";

const currentTime = new Date();

export async function GET() {
    const projects = await prisma.projects.findMany();
    return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
    const { name, description, estimatedDeadline } = await req.json();
    var slugName;

    if (!name || !description) {
        return NextResponse.json(
        { error: "Fields are empty"},
        { status: 400 }
      );
    }

    const checkExistingSlug = await prisma.projects.findUnique({
        where: {
            slug: name
        }
    })

    const newProject = await prisma.projects.create({
        data: {
            name: name,
            description: description,
            archived: false,
            slug: `${slugName}`,
            createdOn: currentTime,
            estimatedDeadline: estimatedDeadline
        }
    })

    return NextResponse.json({
        message: "project made",
        project: newProject
    }, {status: 201})

}