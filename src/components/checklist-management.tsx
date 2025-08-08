import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

type Checklist = {
  id: string
  name: string
  items: string[]
}

export function ChecklistManagement() {
  const [checklists, setChecklists] = useState<Checklist[]>([
    {
      id: '1',
      name: '标准合同审查清单',
      items: [
        '合同主体是否明确',
        '合同条款是否完整',
        '合同权利义务是否对等',
        '合同履行期限是否明确',
        '违约责任是否明确'
      ]
    }
  ])
  const [editingId, setEditingId] = useState<string | null>(null)

  const handleEdit = (id: string) => {
    setEditingId(id)
  }

  const handleSave = () => {
    setEditingId(null)
    // TODO: 保存修改后的审查清单
  }

  const handleDelete = (id: string) => {
    setChecklists(checklists.filter(checklist => checklist.id !== id))
  }

  const handleItemChange = (checklistId: string, itemIndex: number, newValue: string) => {
    setChecklists(checklists.map(checklist => {
      if (checklist.id === checklistId) {
        const newItems = [...checklist.items]
        newItems[itemIndex] = newValue
        return { ...checklist, items: newItems }
      }
      return checklist
    }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>审查清单管理</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {checklists.map(checklist => (
          <div key={checklist.id} className="space-y-4 border rounded-lg p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium">{checklist.name}</h3>
              <div className="space-x-2">
                {editingId === checklist.id ? (
                  <Button onClick={() => handleSave()}>保存</Button>
                ) : (
                  <Button onClick={() => handleEdit(checklist.id)}>
                    编辑
                  </Button>
                )}
                <Button
                  variant="destructive"
                  onClick={() => handleDelete(checklist.id)}
                >
                  删除
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              {checklist.items.map((item, index) => (
                <div key={index}>
                  {editingId === checklist.id ? (
                    <Input
                      value={item}
                      onChange={(e) => handleItemChange(checklist.id, index, e.target.value)}
                    />
                  ) : (
                    <div className="p-2 bg-muted rounded">{item}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}