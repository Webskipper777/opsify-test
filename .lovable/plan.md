

## Диагноз

Страница редактора Home падает с ошибкой **`p.images.split is not a function`** в `ProjectsBlockEditor.tsx` (строка 30). 

Причина: поле `images` в данных проекта хранится как **массив** (из базы данных), а код пытается вызвать `.split()` на нём, что работает только со строками.

## План исправления

**Файл: `src/components/admin/block-editors/ProjectsBlockEditor.tsx`**

Изменить функцию `getImages` (строка 30), чтобы она обрабатывала оба формата — строку и массив:

```typescript
const getImages = (p: Project): string[] => {
  if (Array.isArray(p.images)) return p.images.filter(Boolean);
  if (typeof p.images === 'string' && p.images) return p.images.split(",").map(s => s.trim()).filter(Boolean);
  return [];
};
```

Также обновить интерфейс `Project`, чтобы `images` мог быть `string | string[]`.

Это единственное изменение — одна функция в одном файле.

