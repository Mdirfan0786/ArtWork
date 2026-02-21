import { useState } from "react";
import { useArtworks } from "./hooks/useArtworks";
import ArtworkTable from "./components/ArtworkTable";

function App() {
  const { artworks, currentPage, setCurrentPage, totalRecords, loading } =
    useArtworks();

  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [pendingSelection, setPendingSelection] = useState<number>(0);

  return (
    <div style={{ padding: "2rem" }}>
      <ArtworkTable
        artworks={artworks}
        selectedIds={selectedIds}
        setSelectedIds={setSelectedIds}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalRecords={totalRecords}
        loading={loading}
        pendingSelection={pendingSelection}
        setPendingSelection={setPendingSelection}
      />
    </div>
  );
}

export default App;
