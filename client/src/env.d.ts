/// <reference types="vite/client" />
/// <reference types="node" />

declare module "*.css" {
  const content: { [className: string]: string };
  export default content;
}

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<object, object, unknown>;
  export default component;
}
