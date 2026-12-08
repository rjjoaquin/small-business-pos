import type { SVGProps } from "react";

// Paths are Material Symbols Outlined, 24px (Apache License 2.0).

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ path, ...props }: IconProps & { path: string }) {
  return (
    <svg viewBox="0 -960 960 960" width="24" height="24" fill="currentColor" aria-hidden="true" {...props}>
      <path d={path} />
    </svg>
  );
}

export function AddIcon(props: IconProps) {
  return <Icon path="M440-440H200v-80h240v-240h80v240h240v80H520v240h-80v-240Z" {...props} />;
}

export function RemoveIcon(props: IconProps) {
  return <Icon path="M200-440v-80h560v80H200Z" {...props} />;
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon
      path="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"
      {...props}
    />
  );
}

export function LogoutIcon(props: IconProps) {
  return (
    <Icon
      path="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z"
      {...props}
    />
  );
}

export function PrintIcon(props: IconProps) {
  return (
    <Icon
      path="M640-640v-120H320v120h-80v-200h480v200h-80Zm-480 80h640-640Zm560 100q17 0 28.5-11.5T760-500q0-17-11.5-28.5T720-540q-17 0-28.5 11.5T680-500q0 17 11.5 28.5T720-460Zm-80 260v-160H320v160h320Zm80 80H240v-160H80v-240q0-51 35-85.5t85-34.5h560q51 0 85.5 34.5T880-520v240H720v160Zm80-240v-160q0-17-11.5-28.5T760-560H200q-17 0-28.5 11.5T160-520v160h80v-80h480v80h80Z"
      {...props}
    />
  );
}

export function DeleteIcon(props: IconProps) {
  return (
    <Icon
      path="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"
      {...props}
    />
  );
}

export function ShoppingCartIcon(props: IconProps) {
  return (
    <Icon
      path="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z"
      {...props}
    />
  );
}
