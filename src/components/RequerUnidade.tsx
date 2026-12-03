import { useNavigate } from 'react-router-dom';
import { Building2, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useViewAs } from '@/contexts/ViewAsContext';

// Histórico deste componente: as telas de unidade (Turmas, Financeiro, Notas,
// Alunos, Comercial, Tarefas, Social) só funcionam depois que o franqueador
// escolhe uma unidade. Na v1 elas devolviam <Navigate to="/unidades" /> em
// silêncio -- parecia link quebrado (achado do Pedro, 2026-10-02). A v2 só
// somou um toast antes do mesmo redirect, e não resolveu: o franqueador novo
// clicou nas abas, foi jogado de volta pra lista toda vez e reportou que "as
// abas não estão abrindo" (Marcos, 2026-11-18).
//
// Agora a tela não redireciona mais. Ela explica o que falta e deixa escolher
// a unidade ali mesmo, sem tirar a pessoa do lugar onde ela quis entrar.
export function RequerUnidade() {
  const { unidades, setViewAsId } = useViewAs();
  const navigate = useNavigate();

  return (
    <Card className="max-w-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Building2 className="h-4 w-4 text-primary" />
          Escolha uma unidade
        </CardTitle>
        <CardDescription>
          Esta área mostra os dados de uma unidade por vez. Escolhe qual você quer abrir
          — a tela carrega na hora e você pode trocar depois em Unidades.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {unidades.length === 0 ? (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Ainda não há nenhuma unidade cadastrada na rede.
            </p>
            <Button size="sm" onClick={() => navigate('/unidades')} className="gap-1.5">
              Cadastrar a primeira unidade
            </Button>
          </div>
        ) : (
          unidades.map((unidade) => (
            <Button
              key={unidade.id}
              variant="outline"
              onClick={() => setViewAsId(unidade.id)}
              className="w-full justify-start gap-2"
            >
              <Eye className="h-3.5 w-3.5 shrink-0" />
              {unidade.nome}
            </Button>
          ))
        )}
      </CardContent>
    </Card>
  );
}
