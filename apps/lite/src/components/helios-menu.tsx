import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@morpho-org/uikit/components/shadcn/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { ReactNode } from "react";

import { HeliosLogo } from "@/components/helios-logo";
import { RISKS_DOCUMENTATION, TERMS_OF_USE } from "@/lib/constants";

function DropdownMenuLink({ children, href }: { children: ReactNode; href: string }) {
  return (
    <a href={href} rel="noopener noreferrer" target="_blank">
      <DropdownMenuItem className="text-tertiary-foreground py-1">{children}</DropdownMenuItem>
    </a>
  );
}

export function HeliosMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="text-primary-foreground flex cursor-pointer items-center gap-2">
          <div className="flex items-center gap-2">
            <HeliosLogo size={28} />
            <span className="text-2xl font-bold text-[#de741e]">Helios</span>
          </div>
          <ChevronDown className="h-4 w-4" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        sideOffset={30}
        alignOffset={0}
        align="start"
        className="z-[100] w-56 rounded-2xl border border-gray-200 bg-white p-2 shadow-lg"
      >
        <DropdownMenuLabel className="font-normal">Platform</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuLink href="https://heliosfinance.xyz/">Website</DropdownMenuLink>
          <DropdownMenuLink href="https://app.heliosfinance.xyz/">Main App</DropdownMenuLink>
          <DropdownMenuLink href="https://heliosfinance.xyz/about">About</DropdownMenuLink>
          <DropdownMenuLink href="https://blog.heliosfinance.xyz/">Blog</DropdownMenuLink>
        </DropdownMenuGroup>
        <DropdownMenuLabel className="font-normal">Protocol</DropdownMenuLabel>
        <DropdownMenuGroup>
          <DropdownMenuLink href="https://governance.heliosfinance.xyz/">Governance</DropdownMenuLink>
          <DropdownMenuLink href="https://rewards.heliosfinance.xyz/">Rewards</DropdownMenuLink>
          <DropdownMenuLink href="https://forum.heliosfinance.xyz/">Forum</DropdownMenuLink>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger className="text-tertiary-foreground py-1">Documentation</DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuLink href="https://docs.heliosfinance.xyz/addresses">Addresses</DropdownMenuLink>
                <DropdownMenuLink href={RISKS_DOCUMENTATION}>Risks</DropdownMenuLink>
                <DropdownMenuLink href="https://docs.heliosfinance.xyz/">More...</DropdownMenuLink>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
          <DropdownMenuLink href={TERMS_OF_USE}>Terms</DropdownMenuLink>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
