import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface MoreButtonProps {
  descrition: string;
}

function MoreButton(btnProps: MoreButtonProps) {
  return (
    <div className="text-center mt-12">
      <Button variant="outline" size="lg">
        {btnProps.descrition}
        <ArrowRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
}

export default MoreButton;
