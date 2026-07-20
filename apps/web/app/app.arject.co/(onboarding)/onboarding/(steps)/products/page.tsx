import { StepPage } from "../step-page";
import { ProductSelector } from "./product-selector";

export default function Products() {
  return (
    <StepPage
      title="What do you want to do with Arject?"
      description="Choose how you'll use Arject to grow your business"
      className="max-w-none"
    >
      <ProductSelector />
    </StepPage>
  );
}
