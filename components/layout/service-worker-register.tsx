"use client";

import { useEffect } from "react";

/**
 * Enregistrement du service worker en production uniquement.
 *
 * Le SW (public/sw.js) ne met en cache QUE les ressources statiques
 * immuables (_next/static, icônes). Aucune page, aucune donnée privée
 * ou financière n'est jamais mise en cache — voir docs/securite.md.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Échec silencieux : l'application fonctionne intégralement en
      // réseau. Aucune fonctionnalité hors ligne n'est annoncée en V1.
    });
  }, []);

  return null;
}
