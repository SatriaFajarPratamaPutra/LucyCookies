"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Edit, Trash2, ImageIcon, Package } from "lucide-react"
import { Link, router } from '@inertiajs/react'
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export type Product = {
  id: number
  name: string
  price: number
  stock: number
  image: string
  category: string
}

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <button
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        className="flex items-center gap-2 hover:text-gray-700 transition"
      >
        Produk
        <span className="text-xs ml-1">
          {column.getIsSorted() === "asc" && "↑"}
          {column.getIsSorted() === "desc" && "↓"}
        </span>
      </button>
    ),
    enableColumnFilter: true,
    enableSorting: true,
    cell: ({ row }) => {
      const product = row.original
      return (
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border flex-shrink-0">
            {product.image ? (
              <img 
                src={product.image.startsWith('http') ? product.image : `/storage/${product.image}`} 
                className="w-full h-full object-cover" 
                alt={product.name}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <ImageIcon size={18} />
              </div>
            )}
          </div>
          <span className="font-bold text-gray-800">{product.name}</span>
        </div>
      )
    },
  },
  {
    accessorKey: "category",
    header: "Kategori",
    enableColumnFilter: true,
    cell: ({ row }) => (
      <span className="px-3 py-1 bg-pink-50 text-[#DE3163] rounded-full text-xs font-bold capitalize">
        {row.getValue("category")}
      </span>
    ),
  },
  {
    accessorKey: "stock",
    header: () => <div className="text-center font-bold">Stok</div>,
    enableColumnFilter: true,
    filterFn: (row, id, value) => {
      const stock = row.getValue(id) as number
      if (value === "hampir-habis") return stock <= 10
      if (value === "tersedia") return stock > 10
      return true
    },
    cell: ({ row }) => {
      const stock = parseInt(row.getValue("stock"))
      return (
        <div className="text-center">
          <div className="flex items-center justify-center gap-1.5 mb-1">
            <Package size={14} className={stock <= 5 ? "text-orange-500" : "text-gray-400"} />
            <span className={`font-bold ${stock <= 5 ? "text-orange-600" : "text-gray-700"}`}>
              {stock}
            </span>
          </div>
          {stock <= 10 && (
            <span className="text-[10px] text-orange-500 font-bold uppercase tracking-tighter block">Hampir Habis</span>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: "price",
    header: "Harga",
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("price"))
      const formatted = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
      }).format(amount)
      return <div className="font-medium">{formatted}</div>
    },
  },
  {
    id: "actions",
    header: () => <div className="text-right">Aksi</div>,
    cell: ({ row }) => {
      const product = row.original
      
      const onDelete = () => {
        router.delete(route('products.destroy', product.id)) 
      }

      return (
        <div className="flex justify-end gap-2">
          <Link href={route('products.edit', product.id)}>
            <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
              <Edit size={18} />
            </Button>
          </Link>
          
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-600 hover:bg-red-50"
                    >
                    <Trash2 size={18}/>
                    </Button>
                </AlertDialogTrigger>

                <AlertDialogContent className="rounded-[2rem] border-none shadow2-2xl">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-2xl font-extrabold text-gray-900">
                            Hapus Produk?
                        </AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-500 text-base">
                        Apakah anda yakin ingin menghapus <span className="font-bold text-gray-900">{product.name}</span>?
                        Data yang sudah dihapus tidak dapat dikembalikan ke katalog
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="gap-3 mt-4">
                        <AlertDialogCancel className="rounded-xl border-gray-200 font-bold hover:bg-gray-50 transition-all">
                            Batal
                        </AlertDialogCancel>
                        <AlertDialogAction onClick={onDelete} className="bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold shadow-lg shadow-red-200 transition-all">
                            Ya, Hapus
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
                </AlertDialog>
        </div>
      )
    },
  },
]