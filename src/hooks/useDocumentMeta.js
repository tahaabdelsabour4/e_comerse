import { useEffect } from "react";

export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    document.title = title;
    let descriptionMeta = document.querySelector('meta[name="description"]');

    if (!descriptionMeta) {
      descriptionMeta = document.createElement("meta");
      descriptionMeta.name = "description";
      document.head.appendChild(descriptionMeta);
    }

    descriptionMeta.content = description;
  }, [description, title]);
}
