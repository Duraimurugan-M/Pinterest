import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import PageTransition from "../components/common/PageTransition";

export default function NotFound() {
  return (
    <PageTransition>
      <section className="grid min-h-[calc(100vh-4rem)] place-items-center px-4 text-center">
        <div>
          <p className="text-sm font-semibold text-berry">404</p>
          <h1 className="mt-3 text-4xl font-semibold">This pin slipped away</h1>
          <p className="mt-3 text-zinc-500">The page you are looking for does not exist.</p>
          <Link to="/"><Button className="mt-6">Back to feed</Button></Link>
        </div>
      </section>
    </PageTransition>
  );
}
