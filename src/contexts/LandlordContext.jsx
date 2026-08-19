import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../api";

const LandlordContext = createContext();

const STORAGE_KEY = "vaiza-landlord-data";

const IMG = {
  flat2: "https://images.unsplash.com/photo-1560518341226-4cc34cd9e235?auto=format&fit=crop&w=900&q=80",
  flat1: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
  duplex: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
  bungalow: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  studio: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
  shop: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=900&q=80",
  terrace: "https://images.unsplash.com/photo-1600607688946-ce5a6ca6e6ef?auto=format&fit=crop&w=900&q=80",
  apartment: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80",
};

const seed = () => ({
  profile: {
    name: "Chinedu Okafor",
    businessName: "Okafor Properties",
    phone: "0803 456 7890",
    email: "chinedu@okaforproperties.com",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  properties: [
    {
      id: "lp-1",
      title: "Modern 2 Bedroom Flat",
      location: "GRA, Aba",
      address: "GRA, Aba, Abia State",
      status: "listed",
      rent: "₦1,200,000/year",
      monthlyRent: 100000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.flat2,
    },
    {
      id: "lp-2",
      title: "Spacious 1 Bedroom Apartment",
      location: "Osisioma, Aba",
      address: "Osisioma, Aba, Abia State",
      status: "listed",
      rent: "₦800,000/year",
      monthlyRent: 67000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.flat1,
    },
    {
      id: "lp-3",
      title: "Executive 3 Bedroom Duplex",
      location: "Ogbor Hill, Aba",
      address: "Ogbor Hill, Aba, Abia State",
      status: "unlisted",
      rent: "₦2,500,000/year",
      monthlyRent: 208000,
      agent: "Chisom Nwosu",
      agentPhoto:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      image: IMG.duplex,
    },
    {
      id: "lp-4",
      title: "GRA 3 Bedroom Bungalow",
      location: "GRA, Umuahia",
      address: "GRA, Umuahia, Abia State",
      status: "listed",
      rent: "₦1,800,000/year",
      monthlyRent: 150000,
      agent: "Chisom Nwosu",
      agentPhoto:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      image: IMG.bungalow,
    },
    {
      id: "lp-5",
      title: "Umuahia Road Studio Apartment",
      location: "Umuahia Road, Aba",
      address: "Umuahia Road, Aba, Abia State",
      status: "listed",
      rent: "₦1,440,000/year",
      monthlyRent: 120000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.studio,
    },
    {
      id: "lp-6",
      title: "Ariaria Commercial Shop",
      location: "Ariaria, Aba",
      address: "Ariaria International Market, Aba, Abia State",
      status: "unlisted",
      rent: "₦2,640,000/year",
      monthlyRent: 220000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.shop,
    },
    {
      id: "lp-7",
      title: "Independence Layout Terrace",
      location: "Independence Layout, Enugu",
      address: "Independence Layout, Enugu, Enugu State",
      status: "listed",
      rent: "₦3,120,000/year",
      monthlyRent: 260000,
      agent: "Chisom Nwosu",
      agentPhoto:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      image: IMG.terrace,
    },
    {
      id: "lp-8",
      title: "Lekki 1 Bedroom Apartment",
      location: "Lekki Phase 1, Lagos",
      address: "Lekki Phase 1, Lagos, Lagos State",
      status: "unlisted",
      rent: "₦3,000,000/year",
      monthlyRent: 250000,
      agent: "Daniel Okoro",
      agentPhoto:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      image: IMG.apartment,
    },
  ],
  agents: [
    {
      id: "ag-1",
      name: "Daniel Okoro",
      photo:
        "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      verified: true,
      properties: 8,
      rating: 4.8,
    },
    {
      id: "ag-2",
      name: "Chisom Nwosu",
      photo:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
      verified: true,
      properties: 3,
      rating: 4.9,
    },
  ],
  selfAgent: null,
  activities: [
    { id: "act-1", text: "Modern 2 Bedroom Flat is now listed for rent", time: "10 mins ago" },
    { id: "act-2", text: "Daniel Okoro updated a property listing", time: "2 hours ago" },
    { id: "act-4", text: "Ariaria Commercial Shop was unlisted", time: "Yesterday" },
    { id: "act-5", text: "Chisom Nwosu requested access to your new listing", time: "2 days ago" },
  ],
  attention: [
    { id: "atn-1", text: "3 properties are not currently listed", tone: "warning" },
    { id: "atn-3", text: "Executive 3 Bedroom Duplex has no agent assigned", tone: "warning" },
  ],
});

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seed();
    const parsed = JSON.parse(raw);
    const valid = Array.isArray(parsed.properties) && parsed.profile && parsed.profile.name;
    if (!valid) return seed();
    return {
      ...parsed,
      properties: (Array.isArray(parsed.properties) ? parsed.properties : []).map((p) => ({
        ...p,
        status: p.status === "occupied" || p.status === "maintenance" ? "unlisted" : p.status,
      })),
      agents: Array.isArray(parsed.agents) ? parsed.agents : seed().agents,
      selfAgent: parsed.selfAgent || null,
    };
  } catch {
    return seed();
  }
};

export const LandlordProvider = ({ children }) => {
  const [data, setData] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* ignore quota errors */
    }
  }, [data]);

  useEffect(() => {
    api("/landlord")
      .then((server) => setData(server))
      .catch(() => {
        /* keep local cache if server unreachable */
      });
  }, []);

  const updateProfile = (patch) => {
    setData((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
    api("/landlord/profile", { method: "PATCH", body: patch }).catch(() => {});
  };

  const addProperty = (property) => {
    setData((prev) => ({
      ...prev,
      properties: [property, ...prev.properties],
      activities: [
        { id: `act-${Date.now()}`, text: `"${property.title}" added to your portfolio`, time: "Just now" },
        ...prev.activities,
      ],
    }));
    api("/landlord/properties", { method: "POST", body: property }).catch(() => {});
  };

  const updateProperty = (id, patch) => {
    setData((prev) => ({
      ...prev,
      properties: prev.properties.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
    api(`/landlord/properties/${id}`, { method: "PATCH", body: patch }).catch(() => {});
  };

  const removeProperty = (id) => {
    setData((prev) => ({
      ...prev,
      properties: prev.properties.filter((p) => p.id !== id),
      activities: [
        { id: `act-${Date.now()}`, text: "A property was removed from your portfolio", time: "Just now" },
        ...prev.activities,
      ],
    }));
    api(`/landlord/properties/${id}`, { method: "DELETE" }).catch(() => {});
  };

  const inviteAgent = (name, phone, email) => {
    const inviteCode = `VZ-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setData((prev) => ({
      ...prev,
      agents: [
        {
          id: `ag-${Date.now()}`,
          name,
          phone,
          email,
          photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
          verified: false,
          properties: 0,
          rating: 0,
          inviteCode,
          invitedAt: "Just now",
        },
        ...prev.agents,
      ],
      activities: [
        { id: `act-${Date.now()}`, text: `${name} invited as an agent`, time: "Just now" },
        ...prev.activities,
      ],
    }));
    api("/landlord/agents/invite", { method: "POST", body: { name, phone, email } }).catch(() => {});
  };

  const becomeSelfAgent = (details, propertyIds = []) => {
    const self = {
      id: "self-agent",
      name: details.name || "",
      phone: details.phone || "",
      email: details.email || "",
      photo:
        details.photo ||
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      verified: true,
      properties: propertyIds.length,
      rating: 0,
      since: "Just now",
    };
    setData((prev) => ({
      ...prev,
      selfAgent: self,
      properties: prev.properties.map((p) =>
        propertyIds.includes(p.id)
          ? {
              ...p,
              agent: self.name,
              agentPhoto: self.photo,
              prevAgent: p.agent || "",
              prevAgentPhoto: p.agentPhoto || "",
            }
          : p
      ),
      activities: [
        {
          id: `act-${Date.now()}`,
          text: propertyIds.length
            ? `You are now the agent for ${propertyIds.length} propert${propertyIds.length === 1 ? "y" : "ies"}`
            : "You are now managing your properties as your own agent",
          time: "Just now",
        },
        ...prev.activities,
      ],
    }));
    api("/landlord/self-agent", { method: "POST", body: { ...details, propertyIds } }).catch(() => {});
  };

  const releaseProperty = (p, mode) => {
    if (mode === "restore" && p.prevAgent) {
      return { ...p, agent: p.prevAgent, agentPhoto: p.prevAgentPhoto, prevAgent: "", prevAgentPhoto: "" };
    }
    return {
      ...p,
      agent: "",
      agentPhoto: "",
      prevAgent: "",
      prevAgentPhoto: "",
      status: p.status === "listed" ? "unlisted" : p.status,
    };
  };

  const attachSelfToProperty = (id) => {
    setData((prev) => {
      const self = prev.selfAgent;
      if (!self) return prev;
      const target = prev.properties.find((p) => p.id === id);
      return {
        ...prev,
        properties: prev.properties.map((p) =>
          p.id === id
            ? {
                ...p,
                agent: self.name,
                agentPhoto: self.photo,
                prevAgent: p.agent || "",
                prevAgentPhoto: p.agentPhoto || "",
              }
            : p
        ),
        selfAgent: { ...self, properties: (self.properties || 0) + 1 },
        activities: [
          {
            id: `act-${Date.now()}`,
            text: target ? `You are now managing "${target.title}" as your own agent` : "You attached yourself to a property",
            time: "Just now",
          },
          ...prev.activities,
        ],
      };
    });
    api("/landlord/self-agent", {
      method: "POST",
      body: { name: "", phone: "", email: "", propertyIds: [id] },
    }).catch(() => {});
  };

  const stopManagingProperty = (id, mode = "leave-empty") => {
    setData((prev) => {
      const target = prev.properties.find((p) => p.id === id);
      const wasSelfManaged = target && prev.selfAgent && target.agent === prev.selfAgent.name;
      return {
        ...prev,
        properties: prev.properties.map((p) => (p.id === id ? releaseProperty(p, mode) : p)),
        selfAgent: wasSelfManaged && prev.selfAgent
          ? { ...prev.selfAgent, properties: Math.max(0, (prev.selfAgent.properties || 1) - 1) }
          : prev.selfAgent,
        activities: [
          {
            id: `act-${Date.now()}`,
            text: target
              ? mode === "restore" && target.prevAgent
                ? `"${target.title}" returned to ${target.prevAgent}`
                : `You stopped managing "${target.title}" — it was delisted`
              : "A property was released from your management",
            time: "Just now",
          },
          ...prev.activities,
        ],
      };
    });
    const current = data.properties.find((p) => p.id === id);
    api(`/landlord/properties/${id}`, {
      method: "PATCH",
      body: current ? releaseProperty(current, mode) : { agent: "", agentPhoto: "" },
    }).catch(() => {});
  };

  const stopSelfAgent = (mode = "leave-empty") => {
    setData((prev) => {
      const restored = mode === "restore" ? prev.properties.filter((p) => p.agent === prev.selfAgent?.name && p.prevAgent).length : 0;
      return {
        ...prev,
        selfAgent: null,
        properties: prev.properties.map((p) =>
          prev.selfAgent && p.agent === prev.selfAgent.name ? releaseProperty(p, mode) : p
        ),
        activities: [
          {
            id: `act-${Date.now()}`,
            text: restored
              ? `You stopped being your own agent — ${restored} propert${restored === 1 ? "y" : "ies"} returned to their previous agent${restored === 1 ? "" : "s"}`
              : "You stopped being your own agent",
            time: "Just now",
          },
          ...prev.activities,
        ],
      };
    });
    api("/landlord/self-agent", { method: "DELETE", body: { mode } }).catch(() => {});
  };

  return (
    <LandlordContext.Provider value={{ ...data, updateProfile, addProperty, updateProperty, removeProperty, inviteAgent, becomeSelfAgent, attachSelfToProperty, stopManagingProperty, stopSelfAgent }}>
      {children}
    </LandlordContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLandlord = () => useContext(LandlordContext);
export default LandlordContext;