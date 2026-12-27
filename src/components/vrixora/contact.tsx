import type { ComponentProps } from "react";
import { VRIXORA_WHATSAPP_URL } from "../../lib/vrixora-contact";

export function WhatsAppIcon({ className, ...props }: ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.762-1.653-2.06-.173-.297-.019-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.297-.496.099-.198.05-.372-.025-.521-.074-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.509-.173-.008-.372-.01-.57-.01-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.263.489 1.695.625.712.226 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.04 21.8h-.004a9.87 9.87 0 0 1-5.031-1.377l-.36-.214-3.742.982.999-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.237c.002-5.443 4.433-9.872 9.888-9.872 2.64.001 5.122 1.03 6.988 2.898a9.81 9.81 0 0 1 2.892 6.99c-.003 5.444-4.434 9.873-9.885 9.873m8.413-18.297A11.815 11.815 0 0 0 12.045 0C5.49 0 .155 5.335.151 11.893c0 2.095.548 4.14 1.588 5.945L.052 24l6.3-1.652a11.882 11.882 0 0 0 5.683 1.448h.005c6.551 0 11.889-5.335 11.892-11.894a11.82 11.82 0 0 0-3.48-8.4Z" />
    </svg>
  );
}

export function ContactButton({
  children = "Habla con Vrixora",
  className = "",
  floating = false,
  href = VRIXORA_WHATSAPP_URL,
}: {
  children?: string;
  className?: string;
  floating?: boolean;
  href?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children} por WhatsApp`}
      className={`${floating ? "vx-wa-float" : "vx-contact-button"} ${className}`}
    >
      <WhatsAppIcon className="vx-wa-icon" />
      {!floating && <span>{children}</span>}
    </a>
  );
}
