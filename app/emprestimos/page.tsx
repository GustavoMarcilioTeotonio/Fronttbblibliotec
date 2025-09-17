"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Edit, Trash2, Calendar, AlertCircle, CheckCircle, DollarSign } from "lucide-react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"

export default function EmprestimosPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  // Mock data for loans
  const loans = [
    {
      id: 1,
      estudante: { nome: "Ana Silva", matricula: "2024001" },
      livros: [{ nome: "Dom Casmurro" }],
      dataEmprestimo: "2024-01-05",
      devolPrevista: "2024-01-15",
      dataDevol: null,
      multa: 0,
      pago: "PAGO",
      status: "active",
    },
    {
      id: 2,
      estudante: { nome: "João Santos", matricula: "2024002" },
      livros: [{ nome: "O Cortiço" }, { nome: "Iracema" }],
      dataEmprestimo: "2024-01-02",
      devolPrevista: "2024-01-12",
      dataDevol: null,
      multa: 15.5,
      pago: "DEVENDO",
      status: "overdue",
    },
    {
      id: 3,
      estudante: { nome: "Maria Costa", matricula: "2024003" },
      livros: [{ nome: "A Moreninha" }],
      dataEmprestimo: "2024-01-08",
      devolPrevista: "2024-01-18",
      dataDevol: "2024-01-16",
      multa: 0,
      pago: "PAGO",
      status: "returned",
    },
  ]

  const filteredLoans = loans.filter((loan) => {
    const matchesSearch =
      loan.estudante.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      loan.estudante.matricula.includes(searchTerm) ||
      loan.livros.some((livro) => livro.nome.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesStatus = statusFilter === "all" || loan.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusBadge = (loan: any) => {
    if (loan.status === "returned") {
      return (
        <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
          Devolvido
        </Badge>
      )
    } else if (loan.status === "overdue") {
      return <Badge variant="destructive">Atrasado</Badge>
    } else {
      return <Badge variant="secondary">Ativo</Badge>
    }
  }

  const getPaymentBadge = (pago: string) => {
    return pago === "PAGO" ? (
      <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
        Pago
      </Badge>
    ) : (
      <Badge variant="destructive">Devendo</Badge>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar open={sidebarOpen} onOpenChange={setSidebarOpen} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background p-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">Empréstimos</h1>
              <p className="text-muted-foreground">Gerencie os empréstimos de livros</p>
            </div>

            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle>Lista de Empréstimos</CardTitle>
                    <CardDescription>{filteredLoans.length} empréstimo(s) encontrado(s)</CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                      <Input
                        placeholder="Buscar empréstimos..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-full sm:w-48"
                      />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-full sm:w-40">
                        <SelectValue placeholder="Status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Todos</SelectItem>
                        <SelectItem value="active">Ativos</SelectItem>
                        <SelectItem value="overdue">Atrasados</SelectItem>
                        <SelectItem value="returned">Devolvidos</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Novo Empréstimo
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Estudante</TableHead>
                        <TableHead>Livros</TableHead>
                        <TableHead>Data Empréstimo</TableHead>
                        <TableHead>Vencimento</TableHead>
                        <TableHead>Multa</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Pagamento</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredLoans.map((loan) => (
                        <TableRow key={loan.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{loan.estudante.nome}</div>
                              <div className="text-sm text-muted-foreground">{loan.estudante.matricula}</div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              {loan.livros.map((livro, index) => (
                                <div key={index} className="text-sm">
                                  {livro.nome}
                                </div>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-muted-foreground" />
                              <span>{loan.dataEmprestimo}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              {loan.status === "overdue" ? (
                                <AlertCircle className="h-4 w-4 text-destructive" />
                              ) : loan.status === "returned" ? (
                                <CheckCircle className="h-4 w-4 text-green-600" />
                              ) : (
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                              )}
                              <span>{loan.dataDevol || loan.devolPrevista}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {loan.multa > 0 ? (
                              <div className="flex items-center space-x-1">
                                <DollarSign className="h-4 w-4 text-destructive" />
                                <span className="text-destructive font-medium">R$ {loan.multa.toFixed(2)}</span>
                              </div>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                          <TableCell>{getStatusBadge(loan)}</TableCell>
                          <TableCell>{getPaymentBadge(loan.pago)}</TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end space-x-2">
                              <Button variant="ghost" size="sm">
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
