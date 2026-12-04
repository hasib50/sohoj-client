"use client";
import { useCallback, useEffect, useState } from "react";
import { authClient } from "./auth-client";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

let cache = null;
async function getToken(force) {
  if (!force && cache && cache.exp > Date.now()) return cache.value;
  const { data } = await authClient.token();
  if (!data?.token) return null;
  cache = { value: data.token, exp: Date.now() + 10 * 60 * 1000 };
  return data.token;
}

/** Fetch helper: sends the BetterAuth JWT as a Bearer token. */
export async function api(path, { method = "GET", body, form, auth = true } = {}) {
  const run = async (force) => {
    const headers = {};
    if (auth) {
      const t = await getToken(force);
      if (t) headers.Authorization = `Bearer ${t}`;
    }
    let payload;
    if (form) payload = form;
    else if (body) {
      headers["Content-Type"] = "application/json";
      payload = JSON.stringify(body);
    }
    return fetch(API_URL + path, { method, headers, body: payload });
  };
  let res = await run(false);
  if (res.status === 401 && auth) {
    cache = null;
    res = await run(true);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong. Please try again.");
  return data;
}

/** GET data with loading + error state. */
export function useFetch(path, { auth = true } = {}) {
  const [state, setState] = useState({ data: null, loading: !!path, error: null });
  const load = useCallback(async () => {
    if (!path) return;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      setState({ data: await api(path, { auth }), loading: false, error: null });
    } catch (e) {
      setState({ data: null, loading: false, error: e.message });
    }
  }, [path, auth]);
  useEffect(() => { load(); }, [load]);
  return { ...state, reload: load };
}

export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
