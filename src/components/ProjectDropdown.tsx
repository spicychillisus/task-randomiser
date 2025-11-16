"use client";
import * as React from "react";
import { Accordion } from "radix-ui";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { useState, useEffect } from "react";
import "@/app/styles/project-dropdown.css";
import { CiFolderOn } from "react-icons/ci";


export default function ProjectDropdown(id: string) {

    const [projectName, setProjectName] = useState("");
    const [projectSublinks, setProjectSublinks] = useState([
        "Members", "Tasks"
    ]);
    const [projectTasks, setProjectTasks] = useState([]);

    useEffect(() => {
        async function getProjectName() {
            const project = await fetch('');
        }
    }, [])

    return (
        <>
            <Accordion.Root
                type="single"
                collapsible
            >
                <Accordion.Item value="">
                    <Accordion.Trigger>
                        <div className="project-name">
                            <CiFolderOn /><span className="project-name-text">test</span>
                        </div>
                    </Accordion.Trigger>
                    <Accordion.Content>

                    </Accordion.Content>    
                </Accordion.Item>
            </Accordion.Root>
        </>
    )
}