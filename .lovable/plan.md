

## План

### 1. История изменений настроек шрифтов

Создадим таблицу `settings_versions` (по аналогии с `page_versions`) и добавим UI для просмотра и восстановления предыдущих настроек.

**База данных:**
- Новая таблица `settings_versions` с полями: `id`, `settings_data` (JSONB — снимок всех полей шрифтов), `created_at`, `label` (опционально).
- RLS-политика: чтение и запись только для admin.

**Логика:**
- При каждом нажатии "Save Settings" перед обновлением сохранять текущие настройки как версию в `settings_versions`.
- На странице Settings добавить кнопку "Version History", открывающую диалог со списком версий (дата + значения) и кнопкой "Restore" — по аналогии с `VersionHistoryDialog`.

### 2. Кастомные шрифты для каждой секции

Да, это возможно. Каждый блок уже хранит данные в JSONB-поле `data`. Достаточно добавить в `data` блока опциональные поля типографики.

**Подход:**
- В каждый block editor добавить раскрывающуюся секцию "Typography Override" (Collapsible) с полями: font_family, font_size_title, font_size_subtitle (только те, что релевантны данному блоку).
- Если поля пустые — используются глобальные настройки из `site_settings`. Если заполнены — переопределяют глобальные.
- В `BlockRenderer` / в каждом компоненте секции применять inline-стили из `block.data` с фолбэком на глобальные.
- Не требует изменений в БД — всё хранится в существующем JSONB.

**Изменяемые файлы:**
- Новая миграция для `settings_versions`
- `src/pages/admin/SettingsPage.tsx` — сохранение версий + кнопка истории
- Новый компонент `SettingsVersionDialog.tsx`
- `src/components/admin/block-editors/types.ts` — добавить типы для typography override
- Создать общий компонент `TypographyOverrideEditor.tsx` — переиспользуемая секция для всех block editors
- Каждый block editor — добавить `<TypographyOverrideEditor>`
- `src/components/BlockRenderer.tsx` — передавать typography overrides в секции
- Компоненты секций (Hero, Services, etc.) — применять кастомные стили

### Технические детали

```text
settings_versions
├── id (uuid, PK)
├── settings_data (jsonb) — snapshot of font_family + font_size_*
├── created_at (timestamptz, default now())
└── label (text, nullable)

Block data typography override (stored in block.data):
{
  "title": "...",
  ...existing fields...,
  "typography": {            // optional
    "font_family": "Poppins",
    "font_size_title": "3rem"
  }
}
```

