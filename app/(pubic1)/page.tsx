import { ThemeToggle } from "@/components/ui/themeToggle";
import Image from "next/image";
import Link from "next/link"; // ✅ Added missing Link import
import { buttonVariants } from "@/components/ui/button";



import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FeaturesProps {
  title: string;
  description: string;
  icon: string;
}

const features: FeaturesProps[] = [
  {
    title: 'Catalog Courses',
    description: 'Access a wide range of courses',
    icon: "📚",
  },
  {
    title: 'Interactive Learning',
    description: 'Engage with interactive content and assignments',
    icon: "🎒",
  },
  {
    title: 'Progress Tracking',
    description: 'Track your courses and monitor your progress',
    icon: "📈",
  },
];

export default function Home() {

  return (
    <>
      <section className="relative py-20">
        <div className="flex flex-col items-center space-y-8">
          {/* Logo */}
          <div className="flex items-center justify-center mb-4">
            <Image
              src="/logo.png" // Replace with your actual logo path
              alt="American University of Nigeria Logo"
              width={50}
              height={50}
              className="object-contain"
              priority
            />
          </div>
          
          <Badge variant={"outline"}>
            The Future of Learning in American University of Nigeria
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-center">
            Elevate your Learning Experience
          </h1>
          <p className="max-w-[700px] text-muted-foreground text-center">
            Discover a new way to learn. Access our courses and transform your educational journey.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Link 
              className={buttonVariants({
                size: "lg",
              })} 
              href="/Courses"
            >
              Explore Courses
            </Link>

            <Link 
              className={buttonVariants({
                size: "lg",
                variant: 'outline'
              })} 
              href="/login"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
        {features.map((feature, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>



            </Card>


        ))}


      </section>

    </>
  );
}