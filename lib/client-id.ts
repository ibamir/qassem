

const KEY = 'qassem_client_id'

export function getClientId(): string {
    try {
        const existing = localStorage.getItem(KEY)
        if (existing) return existing

        const id = crypto.randomUUID()
        localStorage.setItem(KEY, id)
        return id
    } catch {
        // Storage blocked (e.g. some private modes): this browser counts as a new participant each time
        return crypto.randomUUID()
    }
}
