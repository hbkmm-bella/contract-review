import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

type Model = {
  id: string
  name: string
  type: string
  endpoint: string
  apiKey: string
  scenario: 'checklist-generation' | 'contract-review'
  prompt?: string
}

export function ModelManagement() {
  const [models, setModels] = useState<Model[]>([
    {
      id: '1',
      name: 'GPT-3.5',
      type: 'OpenAI',
      endpoint: 'https://api.openai.com/v1',
      apiKey: '****',
      scenario: 'checklist-generation',
      prompt: '你是一个专业的合同审查助手，请根据上传的合同生成详细的审查清单。'
    }
  ])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newModel, setNewModel] = useState<Partial<Model>>({
    scenario: 'checklist-generation'
  })

  const handleAddModel = () => {
    if (!newModel.name || !newModel.type || !newModel.endpoint || !newModel.apiKey || !newModel.scenario) return

    const model: Model = {
      id: Date.now().toString(),
      name: newModel.name,
      type: newModel.type,
      endpoint: newModel.endpoint,
      apiKey: newModel.apiKey,
      scenario: newModel.scenario,
      prompt: newModel.prompt
    }

    setModels([...models, model])
    setNewModel({
      scenario: 'checklist-generation'
    })
  }

  const handleEdit = (id: string) => {
    setEditingId(id)
  }

  const handleSave = () => {
    setEditingId(null)
    // TODO: 保存修改后的模型配置
  }

  const handleDelete = (id: string) => {
    setModels(models.filter(model => model.id !== id))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>模型管理</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {/* 添加新模型 */}
        <div className="space-y-4 border rounded-lg p-4">
          <h3 className="text-lg font-medium">添加新模型</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">模型名称</Label>
              <Input
                id="name"
                value={newModel.name || ''}
                onChange={(e) => setNewModel({ ...newModel, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">模型类型</Label>
              <Input
                id="type"
                value={newModel.type || ''}
                onChange={(e) => setNewModel({ ...newModel, type: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endpoint">API端点</Label>
              <Input
                id="endpoint"
                value={newModel.endpoint || ''}
                onChange={(e) => setNewModel({ ...newModel, endpoint: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apiKey">API密钥</Label>
              <Input
                id="apiKey"
                type="password"
                value={newModel.apiKey || ''}
                onChange={(e) => setNewModel({ ...newModel, apiKey: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>使用场景</Label>
              <Select
                value={newModel.scenario}
                onValueChange={(value: 'checklist-generation' | 'contract-review') =>
                  setNewModel({ ...newModel, scenario: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="选择使用场景" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="checklist-generation">审查清单生成</SelectItem>
                  <SelectItem value="contract-review">合同审查</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {newModel.scenario === 'checklist-generation' && (
            <div className="space-y-2">
              <Label htmlFor="prompt">提示词</Label>
              <Textarea
                id="prompt"
                value={newModel.prompt || ''}
                onChange={(e) => setNewModel({ ...newModel, prompt: e.target.value })}
                placeholder="输入生成审查清单的提示词"
              />
            </div>
          )}
          <Button onClick={handleAddModel}>添加模型</Button>
        </div>

        {/* 模型列表 */}
        <div className="space-y-4">
          <h3 className="text-lg font-medium">已配置模型</h3>
          {models.map(model => (
            <div key={model.id} className="border rounded-lg p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium">{model.name}</h4>
                <div className="space-x-2">
                  {editingId === model.id ? (
                    <Button onClick={() => handleSave()}>保存</Button>
                  ) : (
                    <Button onClick={() => handleEdit(model.id)}>
                      编辑
                    </Button>
                  )}
                  <Button
                    variant="destructive"
                    onClick={() => handleDelete(model.id)}
                  >
                    删除
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">类型：</span>
                  {model.type}
                </div>
                <div>
                  <span className="text-gray-500">场景：</span>
                  {model.scenario === 'checklist-generation' ? '审查清单生成' : '合同审查'}
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500">API端点：</span>
                  {model.endpoint}
                </div>
                {model.scenario === 'checklist-generation' && model.prompt && (
                  <div className="col-span-2">
                    <span className="text-gray-500">提示词：</span>
                    {model.prompt}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}