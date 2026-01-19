
import { Button } from 'primereact/button';
import { SearchFilterProps } from "@/types/types";


export default function SearchFilter({query, setQuery, handleSearch} : SearchFilterProps) {

  return (
    <div className="flex">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
        className="border p-2 bg-gray-900 w-[30%] text-gray-300"   
      />
      <Button icon="pi pi-search" severity="secondary" aria-label="Search" onClick={handleSearch} />
    </div>
  );
}