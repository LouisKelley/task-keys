import { useState } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;

    const [items, setItems] = useState<IItem[]>(initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [draft, setDraft] = useState<string>('');

    const sortedItems = [...items].sort((a, b) =>
        sorting === 'ASC' ? a.id - b.id : b.id - a.id,
    );

    const startEditing = (item: IItem) => {
        setEditingId(item.id);
        setDraft(item.name);
    };

    const saveEditing = (id: number) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, name: draft } : item,
            ),
        );
        setEditingId(null);
    };

    const cancelEditing = () => {
        setEditingId(null);
    };

    return (
        <ul>
            {sortedItems.map((item) => (
                <li key={item.id}>
                    {editingId === item.id ? (
                        <input
                            autoFocus
                            value={draft}
                            onChange={(e) => setDraft(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    saveEditing(item.id);
                                } else if (e.key === 'Escape') {
                                    cancelEditing();
                                }
                            }}
                        />
                    ) : (
                        <span onClick={() => startEditing(item)}>
                            {item.name}
                        </span>
                    )}
                </li>
            ))}
        </ul>
    );
}
