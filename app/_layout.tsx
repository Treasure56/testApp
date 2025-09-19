import AppStack from "~/components/layout/AppStack";
import "../global.css";

export default function Layout() {
  return (
    <AppStack
      screens={["index", "onboarding"]}
    />
  );
}
