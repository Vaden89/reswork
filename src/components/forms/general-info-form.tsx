import {
  FormSectionHeader,
  FormSubsectionHeader,
} from '#/components/forms/form-section-header'
import { useEffect } from 'react'
import { LinkRow } from '../link-row'
import { FormField } from '../common/form'
import type { FormProps } from '#/types/section-forms.type'
import { MAX_LINKS } from '#/data/constants/form-defaults'

export const GeneralInfoForm = ({ resumeData, dispatch }: FormProps) => {
  const links = resumeData.links

  useEffect(() => {
    if (links.length === 0) dispatch({ type: 'ADD_LINK' })
  }, [])

  return (
    <>
      <FormSectionHeader
        title="Contact Information"
        description="This is how employers will reach you, Ensure this is accurate."
      />
      <div className="w-full flex flex-col gap-8 mt-5 pb-8 border-b border-border">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            name="firstname"
            label="First Name"
            placeholder="John"
            value={resumeData.first_name}
            onChange={(e) =>
              dispatch({
                type: 'BASIC_UPDATE',
                key: 'first_name',
                value: e.target.value,
              })
            }
          />
          <FormField
            name="lastname"
            label="Last Name"
            placeholder="Doe"
            value={resumeData.last_name}
            onChange={(e) =>
              dispatch({
                type: 'BASIC_UPDATE',
                key: 'last_name',
                value: e.target.value,
              })
            }
          />
        </div>
        <FormField
          name="professional_header"
          label="Professional Header"
          placeholder="Software Engineer"
          value={resumeData.profession}
          onChange={(e) =>
            dispatch({
              type: 'BASIC_UPDATE',
              key: 'profession',
              value: e.target.value,
            })
          }
        />
      </div>
      <div className="w-full flex flex-col gap-8 mt-5 pb-8 border-b border-border">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            name="email"
            label="Email Address"
            placeholder="johndoe@example.com"
            value={resumeData.email}
            onChange={(e) =>
              dispatch({
                type: 'BASIC_UPDATE',
                key: 'email',
                value: e.target.value,
              })
            }
          />
          <FormField
            name="phone"
            label="Phone Number"
            placeholder="+234 907 456 5432"
            value={resumeData.phone}
            onChange={(e) =>
              dispatch({
                type: 'BASIC_UPDATE',
                key: 'phone',
                value: e.target.value,
              })
            }
          />
        </div>
        <FormField
          name="location"
          label="Location (City, Country)"
          placeholder="Lagos, Nigeria"
          value={resumeData.location}
          onChange={(e) =>
            dispatch({
              type: 'BASIC_UPDATE',
              key: 'location',
              value: e.target.value,
            })
          }
        />
      </div>
      <div className="w-full flex flex-col gap-4 mt-5">
        <FormSubsectionHeader
          title="Web Links"
          addLabel={links.length < MAX_LINKS ? 'Add Link' : undefined}
          onAdd={() => dispatch({ type: 'ADD_LINK' })}
        />
        <div className="w-full flex flex-col gap-3">
          {links.map((link, i) => (
            <LinkRow
              key={i}
              link={link}
              canRemove={links.length > 1}
              onRemove={() => dispatch({ type: 'REMOVE_LINK', index: i })}
              onUpdate={(field, value) =>
                dispatch({ type: 'UPDATE_LINK', index: i, field, value })
              }
            />
          ))}
        </div>
      </div>
    </>
  )
}
