import type { Metadata } from "next";
import RoomPage from "@/components/room/RoomPage";
import { rooms } from "@/lib/site";

const room = rooms.find((r) => r.slug === "2-bedroom-private-pool-villa")!;

export const metadata: Metadata = {
  title: room.name,
  description: room.intro,
  openGraph: { images: [`/img/${room.images[0]}-1280.webp`] },
};

export default function TwoBedroomVilla() {
  return <RoomPage room={room} />;
}
