import type { UserTableRow } from "../../../types"

export function getFilteredUserRows(
    rows: UserTableRow[],
    search: string,
    hideInactive: boolean
  ) {
    const query = search.trim().toLowerCase()
  
    let result = rows
  
    if (hideInactive) {
      result = result.filter(
        (row) => row.accountStatus.toLowerCase() === 'active'
      )
    }
  
    if (!query) {
      return result
    }
  
    return result.filter((row) => {
      return (
        row.name.toLowerCase().includes(query) ||
        row.email.toLowerCase().includes(query)
      )
    })
  }

export function getClientResultsLabel(count: number) {
  return `${count} client${count === 1 ? '' : 's'}`
}

export function getResultsLabel(
  count: number,
  singular: string,
  plural?: string
) {
  const finalPlural = plural ?? `${singular}s`
  return `${count} ${count === 1 ? singular : finalPlural}`
}