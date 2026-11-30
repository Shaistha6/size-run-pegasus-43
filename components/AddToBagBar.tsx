/** Demo only. Size selection arrives in the next stage; there is no checkout. */
export function AddToBagBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 h-bar border-t border-sold-out bg-white">
      <div className="mx-auto max-w-[430px] px-gutter py-3">
        <button type="button" disabled className="h-14 w-full rounded-full bg-sold-out font-semibold text-muted">
          Add to Bag (coming next)
        </button>
      </div>
    </div>
  );
}
