

## Live Preview в редакторе блоков

### Идея
Добавить в каждый блок в PageEditor кнопку "Preview", которая разворачивает под формой редактирования live-preview — рендер реального фронтового компонента с текущими данными. Используем уже существующий `BlockRenderer` / `blockMap`.

### Реализация

**1. Новый компонент `src/components/admin/BlockPreview.tsx`**
- Импортирует тот же `blockMap` из `BlockRenderer.tsx`
- Принимает `block: Block`
- Рендерит фронтовый компонент внутри контейнера с масштабированием (`transform: scale(0.5)`, `transform-origin: top left`) и ограниченной высотой, чтобы preview не ломал layout админки
- Оборачивает в `<div className="border rounded-lg overflow-hidden bg-background">` для визуальной изоляции

**2. Обновление `src/pages/admin/PageEditor.tsx`**
- Добавить state `previewBlockId: string | null` для toggle
- В каждый блок-Card добавить кнопку Eye/EyeOff рядом с остальными кнопками
- Под `<BlockEditor>` условно рендерить `<BlockPreview block={block} />` когда preview активен

### Результат
Каждый блок в админке получает toggle "Preview" — при нажатии под формой появляется уменьшенная копия реального фронтового блока с актуальными данными. Редактируешь поле — preview обновляется в реальном времени.

### Файлы
- Создать: `src/components/admin/BlockPreview.tsx`
- Изменить: `src/pages/admin/PageEditor.tsx`

