import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/card";
import { CheckBullet } from "@/components/check-bullet";
import ImageCardCollapsible from "@/components/image-card-collapsible";
import { GetStartedButton } from "@/components/get-started-button";
import { cn } from "@/utils";
import { useRouter } from "next/router";
import { FadeIn } from "../fade-in";

const VIDEO_ID = "YWFAueUdXPU";

const YoutubeEmbed = () => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="relative w-full overflow-hidden rounded-lg" style={{ aspectRatio: "16/9", maxHeight: "140px" }}>
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1`}
          title="What happens in a ketamine session"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          className="group relative h-full w-full"
        >
          <Image
            src={`https://img.youtube.com/vi/${VIDEO_ID}/hqdefault.jpg`}
            alt="What happens in a ketamine session"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 transition group-hover:bg-black/40">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition group-hover:scale-110">
              <svg className="ml-1 h-6 w-6 fill-primary" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>
        </button>
      )}
    </div>
  );
};

const MainCard = ({
  className,
  isHomePage,
}: {
  className?: string;
  isHomePage: boolean;
}) => {
  return (
    <Card
      className={cn(
        className,
        "relative h-fit w-full min-w-64 max-w-96 flex-1 flex-col overflow-clip bg-primary font-medium text-white",
      )}
    >
      <Image
        alt="alt"
        width={1200}
        height={1000}
        src={"/images/circles.jpg"}
        className="pointer-events-none absolute min-h-full min-w-[800px] select-none opacity-20"
      />
      <CardHeader>
        <CardTitle>
          {isHomePage
            ? "Our Treatment Programme"
            : "Ketamine-Assisted Therapy Programme"}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 pb-10 text-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-4">
            <CheckBullet>Comprehensive medical assessment</CheckBullet>
            <CheckBullet>8 week course</CheckBullet>
            <CheckBullet>16+ hours of treatment</CheckBullet>
          </div>
          <div className="flex min-h-24 min-w-24 flex-col justify-center rounded-full bg-white text-center text-primary">
            <p className="text-xl font-bold">£5000</p>
            <p className="text-xs">per patient</p>
          </div>
        </div>
        <p>
          {`We use precise doses of ${isHomePage ? "medication" : "ketamine"} to augment and accelerate progress
          made in talking therapy, delivering tangible improvements within 8 weeks for
          those most in need.`}
        </p>
      </CardContent>
      <CardFooter className="flex h-full flex-col items-center justify-center gap-3 pb-10 lg:flex-row">
        <GetStartedButton variant="inverted" />
        <Link href="/ketamine-assisted-therapy#programme" className="text-sm text-white underline">
          See Treatment Plan
        </Link>
      </CardFooter>
    </Card>
  );
};

export const What = () => {
  const { pathname, query } = useRouter();
  const isHomePage = pathname === "/" || query.condition === "mental-health-clinic" || query.condition === "depression-treatment-clinic-uk";
  
  return (
    <FadeIn>
      <div
        id="what"
        className="flex h-full w-full cursor-pointer scroll-mt-10 flex-col items-center gap-6 bg-white px-3 py-20 md:px-10"
      >
        <h2 className="text-center text-3xl font-semibold">
          What<span className="text-primary"> We Do</span>
        </h2>
        <p className="max-w-[600px] text-center">
          We deliver an 8-week treatment programme, providing transformative
          experiences through our evidence-based protocol.
        </p>
        <div className="flex w-full flex-col items-center justify-center gap-4">
          <MainCard className="lg:hidden" isHomePage={isHomePage} />
          <div className="flex flex-col gap-4 lg:flex-row">
            <ImageCardCollapsible
              title={isHomePage ? "Talking Therapy" : "Talking Therapy"}
              description={
                <CheckBullet>7 sessions included in treatment</CheckBullet>
              }
              content={
                <div className="flex flex-col gap-y-4 p-2 text-sm">
                  <p>
                    We use Acceptance and Commitment Therapy (ACT) as the
                    framework for our therapeutic intervention.
                  </p>
                  <p>ACT is an evidence-based therapy model which focuses on:</p>
                  <ol className="flex list-decimal flex-col gap-2 pl-2">
                    <li>
                      Identifying your core values to help focus life around
                      what is truly important and meaningful to you
                    </li>
                    <li>
                      Equipping you with the psychological tools to more
                      effectively manage painful and stressful experiences
                    </li>
                  </ol>
                  <CheckBullet>
                    In-person or remote session with your allocated therapist
                  </CheckBullet>
                  <CheckBullet>
                    Personalised, collaboratively designed therapy plan for you
                  </CheckBullet>
                </div>
              }
              backgroundImage="/images/therapist_3.png"
            />

            <MainCard className="hidden lg:flex" isHomePage={isHomePage} />
            <ImageCardCollapsible
              title={isHomePage ? "Dosing Sessions" : "Ketamine Sessions"}
              description={
                <CheckBullet>4 sessions included in treatment</CheckBullet>
              }
              content={
                <div className="flex flex-col gap-y-4 p-2 text-sm">
                  <YoutubeEmbed />
                  <p>
                    We use precise intramuscular doses to help you step out of
                    your default reactions and help you form new perspectives.
                  </p>
                  <p>
                    {`Research has shown that ${isHomePage ? "medication" : "ketamine"}, at certain doses, can
                  increase neuroplasticity.`}
                  </p>
                  <p>
                    {`Simply put, ${isHomePage ? "certain medication" : "ketamine"}  can make the brain more responsive
                   to change.`}
                  </p>
                  <CheckBullet>
                    2 hour in-person session with your expert therapist{" "}
                  </CheckBullet>
                  <CheckBullet>
                    Clinical team in attendance (nurse, consultant
                    psychiatrist){" "}
                  </CheckBullet>
                  <CheckBullet>
                    {`Individually tailored intramuscular ${isHomePage ? "" : "ketamine"} doses`}
                  </CheckBullet>
                </div>
              }
              backgroundImage="/images/therapist_4.png"
            />
          </div>
        </div>
      </div>
    </FadeIn>
  );
};
