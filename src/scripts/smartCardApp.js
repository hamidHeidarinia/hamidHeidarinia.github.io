import Alpine from "alpinejs";
import { card } from "./card.js";

window.Alpine = Alpine;
Alpine.data("card", card);
Alpine.start();
