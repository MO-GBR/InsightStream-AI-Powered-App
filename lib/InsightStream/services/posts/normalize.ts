export function normalizeMention(data: any, source: string) {
    if (source === "reddit") {
        return {
            externalId: data.id,
            content: `${data.title} ${data.selfText || ""}`,
            author: data.author || null,
            url: data.link
        };
    }
    if (source === "rss") {
        return {
            externalId: data.guid,
            content: data.title,
            author: data.creator || null,
            url: data.link
        };
    }
    return null;
}