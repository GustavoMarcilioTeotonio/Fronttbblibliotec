"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Edit, Trash2, BookOpen, Package } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"

export default function LivrosPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  // Mock data for books
  const books = [
    { id: 1, nome: "Dom Casmurro", categoria: "ROMANCE", quantidade: 5 },
    { id: 2, nome: "O Cortiço", categoria: "DRAMA", quantidade: 3 },
    { id: 3, nome: "Iracema", categoria: "ROMANCE", quantidade: 7 },
    { id: 4, nome: "A Moreninha", categoria: "ROMANCE", quantidade: 2 },
    { id: 5, nome: "O Guarani", categoria: "AVENTURA", quantidade: 4 },
    { id: 6, nome: "Memórias Póstumas", categoria: "FICCAO_CIENTIFICA", quantidade: 6 },
  ]

  const categories = [
    "ACAO",
    "AVENTURA",
    "BIOGRAFIA",
    "COMEDIA",
    "CONTOS",
    "CRIMES",
    "DRAMA",
    "EDUCACAO",
    "FANTASIA",
    "FICCAO_CIENTIFICA",
    "HISTORIA",
    "INFANTIL",
    "JOVEM_ADULTO",
    "MISTERIO",
    "POESIA",
    "ROMANCE",
    "SUSPENSE",
    "TERROR",
  ]

  const filteredBooks = books.filter((book) => {
    const matchesSearch = book.nome.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || book.categoria === categoryFilter
    return matchesSearch && matchesCategory
  })

  const formatCategory = (category: string) => {
    return category
      .replace("_", " ")
      .toLowerCase()
      .replace(/\b\w/g, (l) => l.toUpperCase())
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Livros</h1>
              <p className="text-muted-foreground">Gerencie o acervo de livros da biblioteca</p>
            </div>

            <Card className="mb-6">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle>Acervo de Livros</CardTitle>
                    <CardDescription>{filteredBooks.length} livro(s) encontrado(s)</CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Buscar livros..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-full sm:w-48"
                      />
                    </div>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Filtrar por categoria" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todas as categorias</SelectItem>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {formatCategory(category)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Novo Livro
                    </Button>
                  </div>
                </div>
              </CardHeader>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
                <Card key={book.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <BookOpen className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg leading-tight">{book.nome}</CardTitle>
                          <Badge variant="secondary" className="mt-1">
                            {formatCategory(book.categoria)}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-2">
                        <Package className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Quantidade:</span>
                        <Badge variant={book.quantidade > 0 ? "default" : "destructive"}>{book.quantidade}</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {book.quantidade > 0 ? "Disponível" : "Esgotado"}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredBooks.length === 0 && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium text-foreground mb-2">Nenhum livro encontrado</h3>
                  <p className="text-muted-foreground text-center mb-4">
                    Não encontramos livros que correspondam aos seus critérios de busca.
                  </p>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Adicionar Primeiro Livro
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
