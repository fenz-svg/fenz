import medir from "./medir.js";
import { createRoot, hydrateRoot } from "react-dom/client";
import FenzLanding from "./FenzLanding.jsx";

const root = document.getElementById("root");
if (root.firstElementChild) hydrateRoot(root, <FenzLanding />);
else createRoot(root).render(<FenzLanding />);
medir();
