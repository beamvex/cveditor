import { useFieldArray, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "./components/ui/label";
import React, { useState } from "react";
import { CVFormData, CVFormDataSections } from "./interface";

const initData: CVFormData = {
  name: "",
  title: "",
  email: "",
  phone: "",
  summary: "",
  skills: "",
  experience: [{ company: "", role: "", description: "", from: "", to: "" }],
  education: [{ institution: "", degree: "", from: "", to: "" }],
  certifications: [{ title: "", issuer: "", date: "" }],
  languages: [{ name: "", proficiency: "" }],
  volunteerWork: [
    { organization: "", role: "", description: "", from: "", to: "" },
  ],
  publications: [{ title: "", description: "", date: "" }],
  references: [{ name: "", relationship: "", email: "", phone: "" }],
};

export function ProfileForm() {
  const [formData, setFormData] = useState(initData);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    sectionIndex?: number,
    sectionName?: keyof CVFormData,
    fieldName?: string
  ) => {
    const { name, value } = e.target;

    if (sectionIndex !== undefined && sectionName && fieldName) {
      const updatedSection = [...formData[sectionName as keyof CVFormDataSections]];
      updatedSection[sectionIndex] = {
        ...updatedSection[sectionIndex],
        [fieldName]: value,
      };

      setFormData((prevData) => ({
        ...prevData,
        [sectionName]: updatedSection,
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const addSection = (sectionName: keyof CVFormDataSections, emptyObj: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [sectionName]: [...prevData[sectionName], emptyObj],
    }));
  };

  const removeSection = (sectionName: keyof CVFormDataSections, index: number) => {
    const updatedSection = formData[sectionName].filter((_, i) => i !== index);
    setFormData((prevData) => ({
      ...prevData,
      [sectionName]: updatedSection,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form data:", formData);
  };

  return (
    <form className="space-y-8">
      {/* Personal Information */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
        <div className="mb-4">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="John Doe"
          />
        </div>
        <div className="mb-4">
          <Label htmlFor="title">Job Title</Label>
          <Input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Software Engineer"
          />
        </div>
        <div className="mb-4">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="johndoe@example.com"
          />
        </div>
        <div className="mb-4">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="+123456789"
          />
        </div>
      </div>

      {/* Professional Summary */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Professional Summary</h2>
        <div className="mb-4">
          <Label htmlFor="summary">Summary</Label>
          <Textarea
            id="summary"
            name="summary"
            value={formData.summary}
            onChange={handleInputChange}
            placeholder="Briefly describe your professional background"
          />
        </div>
      </div>

      {/* Skills */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Technical Skills</h2>
        <div className="mb-4">
          <Label htmlFor="skills">Skills</Label>
          <Textarea
            id="skills"
            name="skills"
            value={formData.skills}
            onChange={handleInputChange}
            placeholder="List your technical skills separated by commas"
          />
        </div>
      </div>

      {/* Dynamic Sections: Experience, Education, etc */}
      {[
        {
          label: "Professional Experience",
          sectionName: "experience",
          fields: [
            { label: "Company", field: "company" },
            { label: "Role", field: "role" },
            { label: "Description", field: "description" },
            { label: "From", field: "from" },
            { label: "To", field: "to" },
          ],
          emptyObj: {
            company: "",
            role: "",
            description: "",
            from: "",
            to: "",
          },
        },
        {
          label: "Education",
          sectionName: "education",
          fields: [
            { label: "Institution", field: "institution" },
            { label: "Degree", field: "degree" },
            { label: "From", field: "from" },
            { label: "To", field: "to" },
          ],
          emptyObj: { institution: "", degree: "", from: "", to: "" },
        },
        {
          label: "Certifications and Awards",
          sectionName: "certifications",
          fields: [
            { label: "Title", field: "title" },
            { label: "Issuer", field: "issuer" },
            { label: "Date", field: "date" },
          ],
          emptyObj: { title: "", issuer: "", date: "" },
        },
        {
          label: "Languages",
          sectionName: "languages",
          fields: [
            { label: "Language", field: "name" },
            { label: "Proficiency", field: "proficiency" },
          ],
          emptyObj: { name: "", proficiency: "" },
        },
        {
          label: "Volunteer Work",
          sectionName: "volunteerWork",
          fields: [
            { label: "Organization", field: "organization" },
            { label: "Role", field: "role" },
            { label: "Description", field: "description" },
            { label: "From", field: "from" },
            { label: "To", field: "to" },
          ],
          emptyObj: {
            organization: "",
            role: "",
            description: "",
            from: "",
            to: "",
          },
        },
        {
          label: "Publications/Speaking Engagements",
          sectionName: "publications",
          fields: [
            { label: "Title", field: "title" },
            { label: "Description", field: "description" },
            { label: "Date", field: "date" },
          ],
          emptyObj: { title: "", description: "", date: "" },
        },
        {
          label: "References",
          sectionName: "references",
          fields: [
            { label: "Name", field: "name" },
            { label: "Relationship", field: "relationship" },
            { label: "Email", field: "email" },
            { label: "Phone", field: "phone" },
          ],
          emptyObj: { name: "", relationship: "", email: "", phone: "" },
        },
      ].map(({ label, sectionName, fields, emptyObj }) => (
        <div className="mb-6" key={sectionName}>
          <h2 className="text-xl font-semibold mb-4">{label}</h2>
          {formData[sectionName as keyof CVFormDataSections].map(
            (item: any, index: number) => (
              <div key={index} className="mb-4 border p-4">
                {fields.map(({ label, field }) => (
                  <div className="mb-2" key={field}>
                    <Label>{label}</Label>
                    <Input
                      value={item[field]}
                      onChange={(e) =>
                        handleInputChange(e, index, sectionName as keyof CVFormDataSections, field)
                      }
                      placeholder={label}
                    />
                  </div>
                ))}
                <Button
                  variant="destructive"
                  onClick={() => removeSection(sectionName as keyof CVFormDataSections, index)}
                >
                  Remove {label}
                </Button>
              </div>
            )
          )}
          <Button
            variant="outline"
            onClick={() => addSection(sectionName as keyof CVFormDataSections, emptyObj)}
          >
            Add {label}
          </Button>
        </div>
      ))}

      {/* Submit */}
      <div className="text-center">
        <Button type="submit">Submit</Button>
      </div>
    </form>
  );
}
