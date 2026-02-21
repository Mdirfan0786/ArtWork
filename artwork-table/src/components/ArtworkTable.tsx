import React, { useEffect, useRef, useState } from "react";
import { OverlayPanel } from "primereact/overlaypanel";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import type { Artwork } from "../types/artwork";
import "primeicons/primeicons.css";

interface Props {
  artworks: Artwork[];
  selectedIds: Set<number>;
  setSelectedIds: React.Dispatch<React.SetStateAction<Set<number>>>;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalRecords: number;
  loading: boolean;
  pendingSelection: number;
  setPendingSelection: React.Dispatch<React.SetStateAction<number>>;
}

function ArtworkTable({
  artworks,
  selectedIds,
  setSelectedIds,
  currentPage,
  setCurrentPage,
  totalRecords,
  loading,
  pendingSelection,
  setPendingSelection,
}: Props) {
  const [count, setCount] = useState<string>("");
  const [totalSelectedCount, setTotalSelectedCount] = useState(0);

  const overlayRef = useRef<OverlayPanel>(null);

  const ROWS_PER_PAGE = 12;

  useEffect(() => {
    if (pendingSelection > 0 && artworks.length > 0) {
      setSelectedIds((prev) => {
        const updated = new Set(prev);

        const rowsToSelect = artworks.slice(0, pendingSelection);

        rowsToSelect.forEach((row) => {
          updated.add(row.id);
        });

        return updated;
      });

      setPendingSelection((prev) =>
        prev > artworks.length ? prev - artworks.length : 0,
      );
    }
  }, [artworks]);

  const onPageChange = (event: any) => {
    setCurrentPage(event.page + 1);
  };

  //   Handling Custom Selection
  const handleCustomSelection = () => {
    const number = Number(count);

    if (isNaN(number) || number <= 0) {
      alert("Please enter a valid number");
      return;
    }

    const newSet = new Set<number>();

    const rowsToSelect = artworks.slice(0, number);
    rowsToSelect.forEach((row) => newSet.add(row.id));

    setSelectedIds(newSet);

    setTotalSelectedCount(number);

    if (number > artworks.length) {
      setPendingSelection(number - artworks.length);
    } else {
      setPendingSelection(0);
    }

    setCount("");
    overlayRef.current?.hide();
  };

  return (
    <div className="card">
      {/* Showing selected rows */}
      <div style={{ marginBottom: "8px" }}>
        Selected Rows: {totalSelectedCount}
      </div>

      {/* Data Table */}
      <DataTable
        value={artworks}
        dataKey="id"
        paginator
        lazy
        loading={loading}
        rows={ROWS_PER_PAGE}
        totalRecords={totalRecords}
        first={(currentPage - 1) * ROWS_PER_PAGE}
        onPage={onPageChange}
        paginatorTemplate="CurrentPageReport PrevPageLink PageLinks NextPageLink"
        currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
        selectionMode="multiple"
        selection={artworks.filter((a) => selectedIds.has(a.id))}
        onSelectionChange={(e: any) => {
          const selectedRows = e.value as Artwork[];

          setSelectedIds((prev) => {
            const updated = new Set(prev);

            artworks.forEach((a) => updated.delete(a.id));
            selectedRows.forEach((row) => updated.add(row.id));

            setTotalSelectedCount(updated.size);

            return new Set(updated);
          });
        }}
      >
        <Column
          selectionMode="multiple"
          headerStyle={{ width: "6rem", position: "relative" }}
          header={
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              <button
                type="button"
                onClick={(e) => overlayRef.current?.toggle(e)}
                style={{
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  position: "absolute",
                  right: 25,
                }}
              >
                <i className="pi pi-chevron-down" />
              </button>
            </div>
          }
        />

        <Column field="title" header="Title" />
        <Column field="place_of_origin" header="Origin" />
        <Column field="artist_display" header="Artist" />

        <Column
          header="Inscriptions"
          body={(rowData: Artwork) =>
            rowData.inscriptions && rowData.inscriptions.trim() !== ""
              ? rowData.inscriptions
              : "N/A"
          }
        />

        <Column field="date_start" header="Start Date" />
        <Column field="date_end" header="End Date" />
      </DataTable>

      {/* Overlay Panel */}
      <OverlayPanel ref={overlayRef}>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div>
            <span style={{ fontWeight: "bold" }}>Select Multiple Rows</span>
          </div>
          <p style={{ fontSize: "small" }}>
            Enter a number of rows to Select across all page
          </p>

          <div style={{ display: "flex", gap: "8px" }}>
            <input
              type="number"
              placeholder="Enter number of rows"
              value={count}
              onChange={(e) => setCount(e.target.value)}
              style={{
                padding: "6px",
                outline: "none",
                borderRadius: "0.3rem",
              }}
            />

            <Button
              label="Select Rows"
              severity="help"
              onClick={handleCustomSelection}
            />
          </div>
        </div>
      </OverlayPanel>
    </div>
  );
}

export default ArtworkTable;
