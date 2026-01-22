import React, { useState } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Search } from 'lucide-react';

export interface Column<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  render?: (value: any, row: T) => React.ReactNode;
  width?: string;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  searchKeys?: (keyof T)[];
  defaultSortKey?: string;
  highlightDiff?: boolean;
}

function DataTable<T extends Record<string, any>>({
  data,
  columns,
  searchKeys = [],
  defaultSortKey,
  highlightDiff = false,
}: DataTableProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  } | null>(defaultSortKey ? { key: defaultSortKey, direction: 'desc' } : null);

  // Filter data based on search
  const filteredData = data.filter((row) => {
    if (!searchTerm) return true;
    return searchKeys.some((key) =>
      String(row[key]).toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortConfig) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (aValue === bValue) return 0;

    const direction = sortConfig.direction === 'asc' ? 1 : -1;

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return (aValue - bValue) * direction;
    }

    return String(aValue).localeCompare(String(bValue)) * direction;
  });

  const handleSort = (key: string) => {
    setSortConfig((current) => {
      if (!current || current.key !== key) {
        return { key, direction: 'desc' };
      }
      if (current.direction === 'desc') {
        return { key, direction: 'asc' };
      }
      return null;
    });
  };

  const getSortIcon = (key: string) => {
    if (!sortConfig || sortConfig.key !== key) {
      return <ArrowUpDown className="w-4 h-4 opacity-40" />;
    }
    return sortConfig.direction === 'asc' ? (
      <ArrowUp className="w-4 h-4 text-primary-400" />
    ) : (
      <ArrowDown className="w-4 h-4 text-primary-400" />
    );
  };

  const getDiffColor = (value: number) => {
    if (value > 0) return 'text-danger-400';
    if (value < 0) return 'text-success-400';
    return 'text-slate-400';
  };

  const getDiffBg = (value: number) => {
    const absValue = Math.abs(value);
    if (absValue > 20) return 'bg-danger-500/10';
    if (absValue > 10) return 'bg-warning-500/10';
    if (absValue > 5) return 'bg-primary-500/10';
    return '';
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      {searchKeys.length > 0 && (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          />
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-slate-700">
        <table className="w-full">
          <thead className="bg-slate-900/50">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={String(column.key)}
                  className={`px-4 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider ${
                    column.width || ''
                  }`}
                >
                  {column.sortable !== false ? (
                    <button
                      onClick={() => handleSort(String(column.key))}
                      className="flex items-center gap-2 hover:text-primary-400 transition-colors"
                    >
                      {column.header}
                      {getSortIcon(String(column.key))}
                    </button>
                  ) : (
                    column.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {sortedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-slate-400"
                >
                  No data found
                </td>
              </tr>
            ) : (
              sortedData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-slate-800/50 transition-colors"
                >
                  {columns.map((column) => {
                    const value = row[column.key];
                    const isDiff =
                      highlightDiff &&
                      (String(column.key).includes('diff') ||
                        String(column.key).includes('Diff'));

                    return (
                      <td
                        key={String(column.key)}
                        className={`px-4 py-3 text-sm ${
                          isDiff
                            ? `font-semibold ${getDiffColor(
                                value
                              )} ${getDiffBg(value)}`
                            : 'text-slate-300'
                        }`}
                      >
                        {column.render ? column.render(value, row) : value}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Results count */}
      <div className="text-sm text-slate-400 text-center">
        Showing {sortedData.length} of {data.length} results
      </div>
    </div>
  );
}

export default DataTable;

