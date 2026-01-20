import { cars } from "@/lib/cars";
import { notFound } from "next/navigation";
import CinematicModelPage from "@/components/cinematic-model-page";

export async function generateStaticParams() {
    return cars.map((car) => ({
        slug: car.id,
    }));
}

export default async function ModelPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const car = cars.find((c) => c.id === slug);

    if (!car) {
        notFound();
    }

    return <CinematicModelPage car={car} />;
}
