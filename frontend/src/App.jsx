import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./components/ui/card";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle>
            Job Tracker
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Button className="w-full">
            Test Button
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;