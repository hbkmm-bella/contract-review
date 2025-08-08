import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type Checklist = {
  id: string
  name: string
  items: string[]
}

type ReviewResult = {
  item: string
  result: string
  suggestion: string
}

export function ContractReview() {
  const [file, setFile] = useState<File | null>(null)
  const [selectedChecklist, setSelectedChecklist] = useState<string>('')
  const [contractContent, setContractContent] = useState<string>('')
  const [reviewResults, setReviewResults] = useState<ReviewResult[]>([])

  // 模拟审查清单数据
  const checklists: Checklist[] = [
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
  ]

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = event.target.files?.[0]
    if (uploadedFile) {
      setFile(uploadedFile)
      // TODO: 读取合同内容
      const mockContent = '这里是合同内容示例...'
      setContractContent(mockContent)
    }
  }

  const handleChecklistSelect = (value: string) => {
    setSelectedChecklist(value)
  }

  const handleReview = async () => {
    if (!file || !selectedChecklist) return

    // TODO: 调用大模型进行合同审查
    const mockResults: ReviewResult[] = [
      {
        item: '合同主体是否明确',
        result: '不合格',
        suggestion: '甲方主体资格证明文件不完整，建议补充营业执照等相关证明材料。'
      },
      {
        item: '合同条款是否完整',
        result: '合格',
        suggestion: '合同条款完整，包含了必要的权利义务约定。'
      }
    ]
    setReviewResults(mockResults)
  }

  return (
    <div className="grid grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>合同内容</CardTitle>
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
            <div className="space-y-2">
              <Label>选择审查清单</Label>
              <Select value={selectedChecklist} onValueChange={handleChecklistSelect}>
                <SelectTrigger>
                  <SelectValue placeholder="选择审查清单" />
                </SelectTrigger>
                <SelectContent>
                  {checklists.map(checklist => (
                    <SelectItem key={checklist.id} value={checklist.id}>
                      {checklist.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {contractContent && (
            <div className="space-y-2">
              <Label>合同内容</Label>
              <div className="p-4 border rounded-lg whitespace-pre-wrap h-[500px] overflow-y-auto">
                {contractContent}
              </div>
            </div>
          )}

          {file && selectedChecklist && (
            <Button onClick={handleReview} className="w-full">
              开始审核
            </Button>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>审核结果</CardTitle>
        </CardHeader>
        <CardContent>
          {reviewResults.length > 0 ? (
            <div className="space-y-6">
              {reviewResults.map((result, index) => (
                <div key={index} className="space-y-2 border rounded-lg p-4">
                  <h3 className="font-medium">{result.item}</h3>
                  <div className={`text-sm ${result.result === '合格' ? 'text-green-600' : 'text-red-600'}`}>
                    审核结果：{result.result}
                  </div>
                  <p className="text-sm text-gray-600">
                    建议：{result.suggestion}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-500 py-8">
              上传合同并选择审查清单后开始审核
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}