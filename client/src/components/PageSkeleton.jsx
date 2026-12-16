import BaseContainer from './BaseContainer.jsx';

export default function PageSkeleton() {
  return (
    <BaseContainer className="py-12">
      <div className="animate-pulse space-y-6">
        <div className="h-36 rounded-3xl bg-[#e3e8f2]" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="h-48 rounded-2xl bg-[#eaeef6]" />
          <div className="h-48 rounded-2xl bg-[#eaeef6]" />
          <div className="h-48 rounded-2xl bg-[#eaeef6]" />
        </div>
      </div>
    </BaseContainer>
  );
}
