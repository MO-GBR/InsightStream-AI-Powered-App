import CommandBar from "@/components/InsightStream/CommandBar";
import Sidebar from "@/components/InsightStream/Sidebar"
import Modal from "@/components/InsightStream/Modal";
import DashboardBackground from "@/style/DashboardBackground";
import GradientAnimation from "@/style/GradientAnimation"
import { SessionProvider } from "next-auth/react";
import Header from "@/components/InsightStream/Header";
import Footer from "@/components/InsightStream/Footer";
import MobileSidebar from "@/components/InsightStream/MobileSidebar";

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<SessionProvider>
			<div className="w-full mb-0">
				<CommandBar />
				<main className="flex w-full">
					<aside>
						<MobileSidebar />
						<Sidebar />
					</aside>
					<div className="w-full">
						<Header />
						<div>{children}</div>
						<Footer />
					</div>
				</main>
			</div>
		</SessionProvider>
	)
}