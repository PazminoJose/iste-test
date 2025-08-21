import {
  Pagination,
  paginationParamsSchema,
} from "@/lib/types/pagination.type";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

type UsePaginationOptions = Pagination & {
  storeInUrl?: boolean;
};

export default function usePagination({
  pageIndex: initialPageIndex = 1,
  pageSize: initialPageSize = 10,
  storeInUrl = false,
}: UsePaginationOptions) {
  const [pagination, setPagination] = useState<Pagination>({
    pageIndex: initialPageIndex,
    pageSize: initialPageSize,
  });

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!storeInUrl) return;

    const urlPageIndex = searchParams.get("pageIndex");
    const urlPageSize = searchParams.get("pageSize");

    const parsed = paginationParamsSchema.safeParse({
      pageIndex: urlPageIndex,
      pageSize: urlPageSize,
    });

    if (parsed.success) {
      setPagination(parsed.data);
    } else {
      const params = new URLSearchParams(searchParams);
      params.set("pageIndex", String(initialPageIndex));
      params.set("pageSize", String(initialPageSize));
      router.replace(`${pathname}?${params.toString()}`);
      setPagination({ pageIndex: initialPageIndex, pageSize: initialPageSize });
    }
  }, []);

  useEffect(() => {
    if (!storeInUrl) return;

    const parsed = paginationParamsSchema.safeParse({
      pageIndex: pagination.pageIndex,
      pageSize: pagination.pageSize,
    });

    if (parsed.success) {
      const params = new URLSearchParams(searchParams);
      params.set("pageIndex", String(parsed.data.pageIndex));
      params.set("pageSize", String(parsed.data.pageSize));
      router.replace(`${pathname}?${params.toString()}`);
    }
  }, [
    pagination.pageIndex,
    pagination.pageSize,
    storeInUrl,
    searchParams,
    router,
    pathname,
  ]);

  return {
    pagination,
    setPagination: (
      newPagination: Pagination | ((prev: Pagination) => Pagination)
    ) => {
      setPagination(newPagination);
    },
  };
}
