import React from "react";

const HeaderNav = ({ items, activeTab, onSelect, variant = "desktop" }) => {
  if (variant === "mobile") {
    return (
      <nav className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? "bg-[#141518] text-[#f4f4f5] border border-[#e85d3f]"
                  : "text-[#9ca3af] hover:text-[#f4f4f5] bg-[#141518] border border-[#24262b]"
              }`}
            >
              {item.isAi && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#e85d3f] shrink-0" />
              )}
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
      {items.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item)}
            className={`flex items-center gap-1.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
              isActive
                ? "text-[#f4f4f5] border-[#e85d3f]"
                : "text-[#9ca3af] hover:text-[#f4f4f5] border-transparent"
            }`}
          >
            {item.isAi && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#e85d3f] shrink-0" />
            )}
            <span>{item.name}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default HeaderNav;
