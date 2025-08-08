import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ChecklistGeneration() {
  const [file, setFile] = useState<File | null>(null)
  const [checklist, setChecklist] = useState<string[]>([])

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0]
    if (uploadedFile) {
      setFile(uploadedFile)
    }
  }

  const handleGenerateChecklist = async () => {
    if (!file) return
    // TODO: 调用大模型生成审查清单
    const mockChecklist = [
      '合同主体是否明确',
      '合同条款是否完整',
      '合同权利义务是否对等',
      '合同履行期限是否明确',
      '违约责任是否明确'
    ]
    setChecklist(mockChecklist)
  }

  const handleSaveChecklist = () => {
    // TODO: 保存审查清单到列表
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>生成审查清单</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="contract">上传合同</Label>
          <Input
            id="contract"
            type="file"
            accept=".doc,.docx,.txt,.pdf"
            onChange={handleFileUpload}
          />
        </div>
        
        {file && (
          <Button onClick={handleGenerateChecklist}>
            生成审查清单
          </Button>
        )}

        {checklist.length > 0 && (
          <div className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-medium">审查清单</h3>
              <ul className="list-disc list-inside space-y-2">
                {checklist.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <Button onClick={handleSaveChecklist}>
              保存审查清单
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}