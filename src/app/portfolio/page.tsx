import { getPortfolioImages } from "./getPortfolioImages";
import PortfolioClient from "./PortfolioClient";

export default function Portfolio() {
  const portfolioItems = getPortfolioImages();
  return <PortfolioClient portfolioItems={portfolioItems} />;
}
