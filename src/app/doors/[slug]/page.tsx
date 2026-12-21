import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DOORS, getDoorBySlug } from "@/data/doors";
import { getProjectsByCategory } from "@/data/projects";
import { DoorRoomView } from "@/components/projects/DoorRoomView";

export function generateStaticParams() {
  return DOORS.map((door) => ({ slug: door.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const door = getDoorBySlug(slug);
  if (!door) return { title: "Door Not Found" };
  return {
    title: `${door.title} — Door ${door.number}`,
    description: door.description,
  };
}

export default async function DoorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const door = getDoorBySlug(slug);
  if (!door) notFound();

  const projects = getProjectsByCategory(door.slug);
  return <DoorRoomView door={door} projects={projects} />;
}
