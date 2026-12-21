
export async function fetchJson<T> (
    url: string,
    parse: (data?: unknown) => T
): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    const data: unknown = await response.json();
    return parse(data);
}