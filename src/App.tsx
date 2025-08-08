import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ChecklistGeneration } from '@/components/checklist-generation'
import { ChecklistManagement } from '@/components/checklist-management'
import { ContractReview } from '@/components/contract-review'
import { ModelManagement } from '@/components/model-management'

function App() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">智能合同审查工具</h1>
      <Tabs defaultValue="checklist-generation" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="checklist-generation">生成审查清单</TabsTrigger>
          <TabsTrigger value="checklist-management">审查清单管理</TabsTrigger>
          <TabsTrigger value="contract-review">合同审核</TabsTrigger>
          <TabsTrigger value="model-management">模型管理</TabsTrigger>
        </TabsList>
        <TabsContent value="checklist-generation">
          <ChecklistGeneration />
        </TabsContent>
        <TabsContent value="checklist-management">
          <ChecklistManagement />
        </TabsContent>
        <TabsContent value="contract-review">
          <ContractReview />
        </TabsContent>
        <TabsContent value="model-management">
          <ModelManagement />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default App