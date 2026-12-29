import { format, parseISO } from "date-fns";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { normalizeDate } from "@/lib/utils";

interface PostCardProps {
  title: string;
  date: string;
  excerpt: string;
  thumbnail: string;
  url: string;
}

const PostCard = ({ title, date, excerpt, thumbnail, url }: PostCardProps) => (
  <Card className="flex h-full flex-col overflow-hidden hover:bg-surface-hover">
    <Link href={url}>
      <div className="relative aspect-video w-full">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full rounded-md object-cover"
        />
      </div>
      <CardContent className="flex-grow p-4">
        <time
          dateTime={date}
          className="mb-2 block text-xs text-muted-foreground"
        >
          {format(parseISO(normalizeDate(date)), "LLLL d, yyyy")}
        </time>
        <h2 className="mb-2 text-xl font-semibold">{title}</h2>
        <p className="line-clamp-3 text-sm text-muted-foreground">{excerpt}</p>
      </CardContent>
    </Link>
  </Card>
);

export default PostCard;
