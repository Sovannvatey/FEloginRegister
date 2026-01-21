import { PostResponse } from "@/lib/types/posts";
import {
    Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export default function Cards({ userId, id, title, body }: PostResponse) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {body}
        </CardDescription>
        <CardAction>
          <Button variant="link">{userId} | {id}</Button>
        </CardAction>
      </CardHeader>
    </Card>
  );
}
