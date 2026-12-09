import type { Metadata } from "next";
import RoomPage from "@/components/room/RoomPage";
import { rooms } from "@/lib/site";

const room = rooms.find((r) => r.slug === "deluxe-suite")!;

export const metadata: Metadata = {
  title: room.name,
  description: room.intro,
  openGraph: { images: [`/img/${room.images[0]}-1280.webp`] },
};

export default function DeluxeSuite() {
  return <RoomPage room={room} />;
}
