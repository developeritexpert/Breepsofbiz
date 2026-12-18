import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft } from "lucide-react";

import { serviceCategories, type ServiceCategoryEntry } from "@/data/services/servicesIndex";
import type { ServiceCategoryId } from "@/data/services/types";
import { cn } from "@/lib/utils";
import { getServiceIcon } from "./serviceIcons";
import { CategoryWorkflowVisual } from "./CategoryWorkflowVisual";

interface MobileServicesMenuProps {
  onNavigate: () => void;
}

const toneIconStyles: Record<ServiceCategoryEntry["tone"], string> = {
  cyan: "bg-[#389EC2]/12 text-[#389EC2]",
  blue: "bg-[#5BC9DF]/15 text-[#1D7FA3]",
  orange: "bg-[#F79C23]/14 text-[#C97308]",
};

export function MobileServicesMenu({ onNavigate }: MobileServicesMenuProps) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openCategory, setOpenCategory] = useState<ServiceCategoryId | null>("ai");

  const toggleCategory = (id: ServiceCategoryId) => {
    setOpenCategory((prev) => (prev === id ? null : id));
  };

  return (
    <div className="rounded-xl bg-muted/40">
      <div className="flex items-center justify-between gap-1">
        <Link
          to="/services"
          onClick={onNavigate}
          className="flex min-h-[44px] flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold text-foreground/80 hover:bg-muted/70 hover:text-foreground"
          activeProps={{ className: "!bg-primary/10 !text-primary" }}
        >
          <span>Services</span>
        </Link>
        <button
          type="button"
          onClick={() => setServicesOpen((prev) => !prev)}
          aria-expanded={servicesOpen}
          aria-controls="mobile-services-accordion"
          aria-label={servicesOpen ? "Collapse services categories" : "Expand services categories"}
          className="mr-1 grid min-h-[44px] min-w-[44px] place-items-center rounded-lg text-foreground/75 transition-colors hover:bg-muted"
        >
          <ChevronDown
            className={cn(
              "size-4 transition-transform duration-200 motion-reduce:transition-none",
              servicesOpen && "rotate-180",
            )}
          />
        </button>
      </div>

      <div
        id="mobile-services-accordion"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none",
          servicesOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="space-y-2 px-2 pb-3 pt-1">
            {/* Back / overview header row */}
            <div className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-white px-2.5 py-2">
              <button
                type="button"
                onClick={() => setServicesOpen(false)}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-md px-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
              >
                <ChevronLeft className="size-3.5" />
                Back
              </button>
              <Link
                to="/services"
                onClick={onNavigate}
                className="inline-flex min-h-[36px] items-center gap-1 rounded-md px-2 text-xs font-semibold text-[#389EC2] transition-colors hover:bg-[#389EC2]/8"
              >
                All Services
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            {/* Category Accordions */}
            <div className="space-y-1.5">
              {serviceCategories.map((category) => {
                const isOpen = openCategory === category.id;
                const Icon = category.icon;
                const panelId = `mobile-service-cat-${category.id}`;

                return (
                  <div
                    key={category.id}
                    className={cn(
                      "rounded-xl border transition-colors",
                      isOpen ? "border-[#389EC2]/30 bg-white shadow-xs" : "border-border/60 bg-white/80",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleCategory(category.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex min-h-[48px] w-full items-center gap-2.5 px-3 py-2.5 text-left"
                    >
                      <span
                        className={cn(
                          "grid size-8 shrink-0 place-items-center rounded-lg",
                          toneIconStyles[category.tone],
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                          <span>{category.num}</span>
                          <span>·</span>
                          <span>{category.services.length} Services</span>
                        </span>
                        <span className="block truncate text-[13px] font-semibold text-[#1D1E20]">
                          {category.name}
                        </span>
                      </span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none",
                          isOpen && "rotate-180 text-[#389EC2]",
                        )}
                      />
                    </button>

                    <div
                      id={panelId}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none",
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-border/60 px-2 pb-2.5 pt-2">
                          <p className="px-2 pb-2 text-xs leading-relaxed text-[#56585E]">
                            {category.shortDescription}
                          </p>
                          <div className="flex flex-col gap-0.5">
                            {category.services.map((service) => {
                              const ServiceIcon = getServiceIcon(service.slug, Icon);
                              return (
                                <Link
                                  key={service.slug}
                                  to="/services/$slug"
                                  params={{ slug: service.slug }}
                                  onClick={onNavigate}
                                  tabIndex={isOpen ? 0 : -1}
                                  className="group flex min-h-[42px] items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[13px] font-medium text-[#1D1E20]/85 transition-colors hover:bg-[#F8FAFB] hover:text-[#389EC2]"
                                  activeProps={{
                                    className: "!bg-[#389EC2]/10 !font-semibold !text-[#389EC2]",
                                  }}
                                >
                                  <span className="flex min-w-0 items-center gap-2.5">
                                    <ServiceIcon
                                      aria-hidden="true"
                                      className="size-4 shrink-0 text-[#56585E] transition-colors group-hover:text-[#389EC2]"
                                    />
                                    <span className="truncate leading-snug">{service.title}</span>
                                  </span>
                                  <ArrowRight className="size-3.5 shrink-0 text-[#56585E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#389EC2]" />
                                </Link>
                              );
                            })}
                          </div>
                          <Link
                            to="/services"
                            hash={category.anchorId}
                            onClick={onNavigate}
                            tabIndex={isOpen ? 0 : -1}
                            className="mt-1.5 flex min-h-[38px] items-center justify-between rounded-lg bg-[#F8FAFB] px-2.5 py-1.5 text-xs font-semibold text-[#389EC2] hover:bg-[#389EC2]/10"
                          >
                            <span>Explore {category.shortTitle}</span>
                            <ArrowUpRight className="size-3.5" />
                          </Link>
                          {isOpen && (
                            <div className="mt-2.5">
                              <CategoryWorkflowVisual categoryId={category.id} theme="light" compact />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
