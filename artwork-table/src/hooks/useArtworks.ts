import { useEffect, useState } from "react";
import type { Artwork } from "../types/artwork";
import { fetchArtworks } from "../api/artWorks";

export const useArtworks = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  //   fetching data
  const fetchData = async (page: number) => {
    try {
      setLoading(true);

      const data = await fetchArtworks(page);

      setArtworks(data.data);
      setTotalRecords(data.pagination.total);
    } catch (error) {
      console.error("Error fetching artworks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchData(currentPage);
  }, [currentPage]);

  return {
    artworks,
    currentPage,
    setCurrentPage,
    totalRecords,
    loading,
  };
};
